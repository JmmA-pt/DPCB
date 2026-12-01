import * as THREE from 'three';
import { getAutomotiveTextures } from './textures.js';
import {
  createBevelBoxGeo,
  createGearGeo,
  createCamLobeGeo,
  createCrankWebGeo,
  createImpellerGroup,
  createWankelHousingGeo,
  createWankelRotorGeo,
  createHelixSpringGeo,
  createCoupledPipeGroup,
} from './meshKit.js';

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function analyzeCarPowertrain(car) {
  const g = car.geometry;
  const eng = (car.engine || '').toLowerCase();
  const cat = (car.category || '').toLowerCase();
  const style = g.body_style || 'wedge_supercar';
  const L = g.length;
  const zMin = -L / 2;
  const zMax = L / 2;
  const zFront = zMax - g.front_overhang;
  const zRear = zMin + g.rear_overhang;
  const zCabFront = zMin + g.cabin_start * L;
  const zCabRear = zMin + g.cabin_end * L;

  const isEV = cat.includes('elétrico') || eng.includes('motores elétricos') || eng.includes('tri-motor') || eng.includes('kwh');
  const isHybrid = !isEV && (eng.includes('híbrido') || eng.includes('kers') || eng.includes('elétricos'));

  let engineFamily = 'v8';
  let cylinders = 8;
  if (isEV) {
    engineFamily = eng.includes('4 ') ? 'ev_quad' : eng.includes('3 ') || eng.includes('tri') ? 'ev_tri' : 'ev_dual';
    cylinders = 0;
  } else if (eng.includes('w16')) {
    engineFamily = 'w16';
    cylinders = 16;
  } else if (eng.includes('v12')) {
    engineFamily = 'v12';
    cylinders = 12;
  } else if (eng.includes('v10')) {
    engineFamily = 'v10';
    cylinders = 10;
  } else if (eng.includes('flat-6')) {
    engineFamily = 'flat6';
    cylinders = 6;
  } else if (eng.includes('boxer-4')) {
    engineFamily = 'boxer4';
    cylinders = 4;
  } else if (eng.includes('rotor') || eng.includes('wankel')) {
    engineFamily = 'rotary';
    cylinders = 2;
  } else if (eng.includes('v8')) {
    engineFamily = 'v8';
    cylinders = 8;
  } else if (eng.includes('v6')) {
    engineFamily = 'v6';
    cylinders = 6;
  } else if (eng.includes('l6') || eng.includes('6 em linha')) {
    engineFamily = 'inline6';
    cylinders = 6;
  } else if (eng.includes('l4') || eng.includes('turbo central') || eng.includes('1.8')) {
    engineFamily = 'inline4';
    cylinders = 4;
  }

  let induction = 'na';
  if (isEV) induction = 'electric';
  else if (eng.includes('quad-turbo')) induction = 'quad_turbo';
  else if (eng.includes('twin-turbo') || eng.includes('biturbo')) induction = 'twin_turbo';
  else if (eng.includes('turbo')) induction = 'turbo';
  else if (eng.includes('supercharged')) induction = 'supercharged';

  let layout = 'front';
  if (isEV) layout = 'ev';
  else if (car.id.includes('911') || car.id.includes('delorean')) layout = 'rear';
  else if (
    style === 'hypercar_aero' ||
    style === 'wedge_supercar' ||
    car.id.includes('918-spyder') ||
    car.id.includes('alpine-a110') ||
    car.id.includes('458-italia')
  ) {
    layout = 'mid';
  }

  let engineZ, gearboxZ;
  if (layout === 'ev') {
    engineZ = zRear;
    gearboxZ = zFront;
  } else if (layout === 'rear') {
    engineZ = Math.max(zMin + 0.34, zRear - 0.14);
    gearboxZ = zRear + 0.32;
  } else if (layout === 'mid') {
    const bayFront = zCabRear - 0.10;
    const bayRear = zRear + 0.05;
    engineZ = lerp(bayFront, bayRear, 0.48);
    gearboxZ = Math.max(zMin + 0.28, zRear - 0.08);
  } else {
    const bayRear = zCabFront + 0.10;
    const bayFront = zMax - 0.38;
    engineZ = lerp(bayRear, bayFront, 0.48);
    gearboxZ = zCabFront - 0.18;
  }

  const radiatorZ = layout === 'ev'
    ? zMax - 0.28
    : layout === 'mid' || layout === 'rear'
      ? zMax - 0.26
      : zMax - 0.22;

  const isMonocoque =
    style === 'hypercar_aero' ||
    style === 'wedge_supercar' ||
    car.id.includes('918') ||
    car.id.includes('alfa-romeo-giulia') ||
    car.id.includes('alpine');

  return {
    layout,
    engineFamily,
    cylinders,
    induction,
    isHybrid,
    isEV,
    isMonocoque,
    drivetrain: car.drivetrain || 'RWD',
    engineZ,
    gearboxZ,
    radiatorZ,
    zFront,
    zRear,
    zCabFront,
    zCabRear,
    zMin,
    zMax,
  };
}

function makeStrut(a, b, radius, material, radialSegments = 8) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 0.002) return new THREE.Group();
  const geo = new THREE.CylinderGeometry(radius, radius, len, radialSegments);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

function makeTube(points, radius, material, tubularSegments = 18, radialSegments = 7) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false);
  return new THREE.Mesh(geo, material);
}

/**
 * Builds all internal mechanical systems inside the car with live animated cutaway kinematics.
 */
export function buildAutopsyInternals(car, g) {
  const tex = getAutomotiveTextures();
  const pt = analyzeCarPowertrain(car);
  const root = new THREE.Group();
  root.name = 'autopsy-internals';

  const L = g.length;
  const W = g.width;
  const halfW = W / 2;
  const ride = g.ground_clearance;
  const floorY = ride + 0.055;
  const wheelR = g.wheel_radius;
  const wheelW = g.wheel_width;
  const trackHalfX = halfW - wheelW * 0.65;

  // Precision Metallic & Translucent Cutaway Materials (inspired by Dynamic Kinematrix)
  const castAlumMat = new THREE.MeshStandardMaterial({
    color: 0xb4becb,
    bumpMap: tex.engineBump,
    bumpScale: 0.008,
    roughness: 0.34,
    metalness: 0.86,
  });

  const cncSteelMat = new THREE.MeshStandardMaterial({
    color: 0xd6dee9,
    roughness: 0.18,
    metalness: 0.94,
  });

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x333b48,
    bumpMap: tex.engineBump,
    bumpScale: 0.006,
    roughness: 0.44,
    metalness: 0.80,
  });

  const blockCutawayMat = new THREE.MeshPhysicalMaterial({
    color: 0x64748b,
    roughness: 0.25,
    metalness: 0.55,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
  });

  const sleeveCutawayMat = new THREE.MeshPhysicalMaterial({
    color: 0x94a3b8,
    roughness: 0.18,
    metalness: 0.72,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  });

  const gearboxCutawayMat = new THREE.MeshPhysicalMaterial({
    color: 0x475569,
    roughness: 0.24,
    metalness: 0.62,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4a448,
    roughness: 0.24,
    metalness: 0.88,
  });

  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xd97742,
    roughness: 0.22,
    metalness: 0.92,
  });

  const brandLower = (car.brand || '').toLowerCase();
  let valveHex = 0xdc2626;
  if (brandLower.includes('lamborghini') || brandLower.includes('mclaren') || brandLower.includes('koenigsegg')) {
    valveHex = 0xd97706;
  } else if (brandLower.includes('bugatti') || brandLower.includes('subaru') || brandLower.includes('alpine')) {
    valveHex = 0x2563eb;
  } else if (brandLower.includes('porsche') || brandLower.includes('mercedes') || brandLower.includes('audi')) {
    valveHex = 0x475569;
  } else if (brandLower.includes('aston') || brandLower.includes('jaguar')) {
    valveHex = 0x059669;
  }
  const valveCoverMat = new THREE.MeshPhysicalMaterial({
    color: valveHex,
    roughness: 0.32,
    metalness: 0.45,
    clearcoat: 0.55,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });

  const carbonInternalMat = new THREE.MeshPhysicalMaterial({
    color: 0x232832,
    map: tex.carbonMap,
    bumpMap: tex.carbonBump,
    bumpScale: 0.004,
    roughness: 0.26,
    metalness: 0.42,
    clearcoat: 0.85,
  });

  const titaniumExhaustMat = new THREE.MeshStandardMaterial({
    color: 0xb8865b,
    roughness: 0.26,
    metalness: 0.90,
  });

  const hvOrangeMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0x9a3412,
    emissiveIntensity: 0.28,
    roughness: 0.32,
    metalness: 0.22,
  });

  const siliconeBlueMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.38,
    metalness: 0.18,
  });

  const springMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(car.caliper_color || '#ef4444'),
    roughness: 0.24,
    metalness: 0.58,
  });

  const radiatorMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    map: tex.radiatorMap,
    roughness: 0.32,
    metalness: 0.82,
  });

  const batteryCellMat = new THREE.MeshStandardMaterial({
    color: 0x1e40af,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.22,
    roughness: 0.28,
    metalness: 0.68,
  });

  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x14171f,
    roughness: 0.84,
    metalness: 0.08,
  });

  const subsystems = {
    engine: new THREE.Group(),
    drivetrain: new THREE.Group(),
    suspension: new THREE.Group(),
    cooling: new THREE.Group(),
    exhaust: new THREE.Group(),
    chassis: new THREE.Group(),
  };

  Object.entries(subsystems).forEach(([key, grp]) => {
    grp.name = `autopsy-${key}`;
    root.add(grp);
  });

  // Live animation registries updated every frame
  const kin = {
    pistons: [],
    crankshafts: [],
    cams: [],
    valves: [],
    impellers: [],
    rotorsWankel: [],
    evRotors: [],
    gears: [],
    pulleys: [],
    hvPulses: [],
    spinFans: [],
    spinDriveshafts: [],
  };

  // =========================================================================
  // 1. CHASSIS, MONOCOQUE / LADDER FRAME, CRASH BEAMS & BATTERY / FUEL CELL
  // =========================================================================
  {
    const cg = subsystems.chassis;
    const frameW = W * 0.56;

    if (pt.isMonocoque) {
      const tubSpan = pt.zCabFront - pt.zCabRear + 0.16;
      const tubCenterZ = (pt.zCabFront + pt.zCabRear) / 2;
      for (const sx of [-1, 1]) {
        const sill = new THREE.Mesh(createBevelBoxGeo(0.11, 0.17, tubSpan, 0.018), carbonInternalMat);
        sill.position.set(sx * (frameW * 0.56), floorY + 0.08, tubCenterZ);
        cg.add(sill);
      }
      const frontBulkhead = new THREE.Mesh(createBevelBoxGeo(frameW * 1.15, 0.28, 0.055, 0.012), carbonInternalMat);
      frontBulkhead.position.set(0, floorY + 0.14, pt.zCabFront + 0.06);
      cg.add(frontBulkhead);

      const rearBulkhead = new THREE.Mesh(createBevelBoxGeo(frameW * 1.15, 0.32, 0.065, 0.012), carbonInternalMat);
      rearBulkhead.position.set(0, floorY + 0.16, pt.zCabRear - 0.05);
      cg.add(rearBulkhead);

      for (const sx of [-1, 1]) {
        const xRail = sx * (frameW * 0.42);
        cg.add(makeStrut(
          new THREE.Vector3(xRail, floorY + 0.28, pt.zCabRear - 0.05),
          new THREE.Vector3(xRail * 0.92, floorY + 0.24, pt.zRear - 0.15),
          0.020,
          castAlumMat
        ));
        cg.add(makeStrut(
          new THREE.Vector3(xRail, floorY + 0.05, pt.zCabRear - 0.05),
          new THREE.Vector3(xRail * 0.92, floorY + 0.08, pt.zRear - 0.15),
          0.022,
          castAlumMat
        ));
        cg.add(makeStrut(
          new THREE.Vector3(xRail * 0.96, floorY + 0.26, pt.zRear + 0.04),
          new THREE.Vector3(xRail * 0.96, floorY + 0.07, pt.zRear + 0.04),
          0.018,
          castAlumMat
        ));
      }
    } else {
      for (const sx of [-1, 1]) {
        const rx = sx * (frameW * 0.44);
        const rail = new THREE.Mesh(createBevelBoxGeo(0.065, 0.085, L * 0.84, 0.012), darkMetalMat);
        rail.position.set(rx, floorY + 0.03, 0);
        cg.add(rail);
      }
      for (const cz of [pt.zFront + 0.22, pt.zCabFront, 0, pt.zCabRear, pt.zRear - 0.18]) {
        const cross = new THREE.Mesh(createBevelBoxGeo(frameW * 0.92, 0.055, 0.065, 0.01), darkMetalMat);
        cross.position.set(0, floorY + 0.025, cz);
        cg.add(cross);
      }
    }

    const frontCrash = new THREE.Mesh(createBevelBoxGeo(W * 0.68, 0.075, 0.06, 0.014), castAlumMat);
    frontCrash.position.set(0, ride + 0.18, pt.zMax - 0.14);
    cg.add(frontCrash);

    const rearCrash = new THREE.Mesh(createBevelBoxGeo(W * 0.66, 0.075, 0.06, 0.014), castAlumMat);
    rearCrash.position.set(0, ride + 0.22, pt.zMin + 0.14);
    cg.add(rearCrash);

    if (pt.isEV) {
      const packLen = (pt.zFront - pt.zRear) * 0.64;
      const packW = W * 0.64;
      const packZ = (pt.zFront + pt.zRear) / 2;

      const packTray = new THREE.Mesh(createBevelBoxGeo(packW * 1.03, 0.036, packLen * 1.03, 0.008), darkMetalMat);
      packTray.position.set(0, floorY + 0.025, packZ);
      cg.add(packTray);

      const packShell = new THREE.Mesh(createBevelBoxGeo(packW, 0.095, packLen, 0.014), gearboxCutawayMat);
      packShell.position.set(0, floorY + 0.085, packZ);
      cg.add(packShell);

      const cols = 4;
      const rows = 6;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = (c - (cols - 1) / 2) * (packW / cols);
          const cz = packZ + (r - (rows - 1) / 2) * (packLen / rows);
          const cell = new THREE.Mesh(
            createBevelBoxGeo(packW / cols - 0.035, 0.048, packLen / rows - 0.035, 0.006),
            batteryCellMat
          );
          cell.position.set(cx, floorY + 0.075, cz);
          cg.add(cell);

          const busbar = new THREE.Mesh(createBevelBoxGeo(packW / cols - 0.05, 0.010, 0.022, 0.002), copperMat);
          busbar.position.set(cx, floorY + 0.104, cz);
          cg.add(busbar);
        }
      }

      // HV BDU Junction Box + Orange HV conduits with pulsing energy dots
      const bdu = new THREE.Mesh(createBevelBoxGeo(0.24, 0.075, 0.18, 0.012), hvOrangeMat);
      bdu.position.set(0, floorY + 0.12, pt.zRear + 0.30);
      cg.add(bdu);

      const pulseMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
      for (const sx of [-0.07, 0.07]) {
        const pts = [
          new THREE.Vector3(sx, floorY + 0.11, pt.zRear + 0.08),
          new THREE.Vector3(sx, floorY + 0.125, packZ),
          new THREE.Vector3(sx, floorY + 0.11, pt.zFront - 0.08),
        ];
        cg.add(makeTube(pts, 0.014, hvOrangeMat, 14));
        const curve = new THREE.CatmullRomCurve3(pts);
        for (let k = 0; k < 2; k++) {
          const orb = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), pulseMat);
          cg.add(orb);
          kin.hvPulses.push({ mesh: orb, curve, offset: k * 0.5 });
        }
      }
    } else {
      const tankZ = pt.layout === 'mid' ? pt.zCabRear - 0.02 : pt.zRear - 0.10;
      const tank = new THREE.Mesh(createBevelBoxGeo(W * 0.44, 0.15, 0.34, 0.024), carbonInternalMat);
      tank.position.set(0, floorY + 0.10, tankZ);
      cg.add(tank);

      const ecu = new THREE.Mesh(createBevelBoxGeo(0.16, 0.04, 0.12, 0.008), castAlumMat);
      ecu.position.set(-W * 0.18, floorY + 0.24, pt.zCabFront + 0.02);
      cg.add(ecu);
    }

    const pedalX = W * 0.17;
    const pedalZ = pt.zCabFront - 0.10;
    for (let p = 0; p < 3; p++) {
      cg.add(makeStrut(
        new THREE.Vector3(pedalX + (p - 1) * 0.055, floorY + 0.24, pedalZ + 0.06),
        new THREE.Vector3(pedalX + (p - 1) * 0.055, floorY + 0.08, pedalZ),
        0.008,
        cncSteelMat
      ));
      const pad = new THREE.Mesh(createBevelBoxGeo(0.036, 0.055, 0.012, 0.003), cncSteelMat);
      pad.position.set(pedalX + (p - 1) * 0.055, floorY + 0.08, pedalZ);
      pad.rotation.x = -0.35;
      cg.add(pad);
    }
  }

  // =========================================================================
  // 2. LIVE KINEMATIC CUTAWAY ENGINE / ELECTRIC DRIVE UNITS
  // =========================================================================
  {
    const eg = subsystems.engine;

    if (pt.isEV) {
      const buildEDU = (zPos, isDual = true) => {
        const edu = new THREE.Group();
        edu.position.set(0, wheelR, zPos);

        const motors = isDual ? [-0.15, 0.15] : [0];
        for (const mx of motors) {
          // Translucent outer motor shell revealing laminated stator, copper hairpins & rotating rotor!
          const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.150, 0.150, 0.23, 24), gearboxCutawayMat);
          shell.rotation.z = Math.PI / 2;
          shell.position.x = mx;
          edu.add(shell);

          for (const endS of [-1, 1]) {
            const endBell = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.026, 24), darkMetalMat);
            endBell.rotation.z = Math.PI / 2;
            endBell.position.x = mx + endS * 0.115;
            edu.add(endBell);
          }

          // 12 copper hairpin stator teeth
          for (let s = 0; s < 12; s++) {
            const sa = (s * Math.PI * 2) / 12;
            const tooth = new THREE.Mesh(createBevelBoxGeo(0.17, 0.035, 0.026, 0.003), copperMat);
            tooth.position.set(mx, Math.cos(sa) * 0.118, Math.sin(sa) * 0.118);
            tooth.rotation.x = sa;
            edu.add(tooth);
          }

          // Spinning Inner Magnet Rotor + Shaft
          const rotorGrp = new THREE.Group();
          rotorGrp.position.x = mx;
          const core = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.16, 18), castAlumMat);
          core.rotation.z = Math.PI / 2;
          rotorGrp.add(core);
          for (let m = 0; m < 8; m++) {
            const ma = (m * Math.PI * 2) / 8;
            const mag = new THREE.Mesh(createBevelBoxGeo(0.14, 0.014, 0.028, 0.002), cncSteelMat);
            mag.position.set(0, Math.cos(ma) * 0.084, Math.sin(ma) * 0.084);
            mag.rotation.x = ma;
            rotorGrp.add(mag);
          }
          edu.add(rotorGrp);
          kin.evRotors.push(rotorGrp);
        }

        const inverter = new THREE.Mesh(createBevelBoxGeo(0.42, 0.075, 0.24, 0.014), cncSteelMat);
        inverter.position.set(0, 0.185, 0);
        edu.add(inverter);
        for (let f = -2; f <= 2; f++) {
          const fin = new THREE.Mesh(createBevelBoxGeo(0.36, 0.016, 0.012, 0.003), darkMetalMat);
          fin.position.set(0, 0.23, f * 0.042);
          edu.add(fin);
        }
        const hvPlug = new THREE.Mesh(createBevelBoxGeo(0.10, 0.04, 0.06, 0.008), hvOrangeMat);
        hvPlug.position.set(0, 0.22, 0.06);
        edu.add(hvPlug);

        return edu;
      };

      eg.add(buildEDU(pt.zRear, pt.engineFamily === 'ev_quad' || pt.engineFamily === 'ev_tri'));
      if (pt.drivetrain === 'AWD') {
        eg.add(buildEDU(pt.zFront, pt.engineFamily === 'ev_quad'));
      }
    } else {
      // Live Kinematic ICE Assembly
      const engineGroup = new THREE.Group();
      const crankY = floorY + 0.14;
      engineGroup.position.set(0, crankY, pt.engineZ);

      const perBank =
        pt.engineFamily === 'w16' ? 4 :
        pt.engineFamily === 'v12' ? 6 :
        pt.engineFamily === 'v10' ? 5 :
        pt.engineFamily === 'v8' ? 4 :
        pt.engineFamily === 'v6' ? 3 :
        pt.engineFamily === 'flat6' ? 3 :
        pt.engineFamily === 'boxer4' ? 2 :
        pt.engineFamily === 'inline6' ? 6 :
        pt.engineFamily === 'inline4' ? 4 : 2;

      const blockLen = clamp(perBank * 0.088 + 0.10, 0.30, 0.62);
      const isFlat = pt.engineFamily === 'flat6' || pt.engineFamily === 'boxer4';
      const isInline = pt.engineFamily === 'inline6' || pt.engineFamily === 'inline4';
      const isRotary = pt.engineFamily === 'rotary';

      // Finned Aluminum Oil Sump below Crankcase
      const sump = new THREE.Mesh(createBevelBoxGeo(0.25, 0.068, blockLen * 0.94, 0.015), darkMetalMat);
      sump.position.y = -0.085;
      engineGroup.add(sump);

      if (isRotary) {
        // Live Orbiting Wankel Rotary Assembly
        const housingGeo = createWankelHousingGeo(0.105, 0.056);
        const rotorGeo = createWankelRotorGeo(0.084, 0.050);
        const gearGeo = createGearGeo(14, 0.025, 0.032, 0.058);

        for (let rIdx = 0; rIdx < 2; rIdx++) {
          const rz = rIdx === 0 ? -0.075 : 0.075;
          const housing = new THREE.Mesh(housingGeo, blockCutawayMat);
          housing.rotation.y = Math.PI / 2;
          housing.position.z = rz;
          engineGroup.add(housing);

          const rotor = new THREE.Mesh(rotorGeo, cncSteelMat);
          rotor.rotation.y = Math.PI / 2;
          rotor.position.z = rz;
          engineGroup.add(rotor);

          const gear = new THREE.Mesh(gearGeo, brassMat);
          gear.rotation.y = Math.PI / 2;
          gear.position.z = rz;
          engineGroup.add(gear);

          kin.rotorsWankel.push({
            rotor,
            gear,
            z: rz,
            ecc: 0.016,
            phase: rIdx * Math.PI,
          });
        }

        const intakePlenum = new THREE.Mesh(createBevelBoxGeo(0.22, 0.085, 0.26, 0.022), castAlumMat);
        intakePlenum.position.set(0.05, 0.19, 0);
        engineGroup.add(intakePlenum);
      } else {
        // Main Crankshaft + Translucent Crankcase
        const crankShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, blockLen * 1.08, 14), cncSteelMat);
        crankShaft.rotation.x = Math.PI / 2;
        engineGroup.add(crankShaft);
        kin.crankshafts.push(crankShaft);

        const crankCase = new THREE.Mesh(createBevelBoxGeo(0.23, 0.12, blockLen, 0.018), blockCutawayMat);
        crankCase.position.y = 0.02;
        engineGroup.add(crankCase);

        const crankR = isFlat ? 0.034 : 0.038;
        const rodLen = isFlat ? 0.088 : 0.102;
        const cylR = clamp((blockLen * 0.78) / (perBank * 2.35), 0.026, 0.044);
        const pistonH = cylR * 1.15;
        const deckDist = crankR + rodLen + pistonH * 0.58;
        const bankTilt = isInline ? 0 : isFlat ? Math.PI * 0.47 : 0.56;
        const banks = isInline ? [0] : [-1, 1];

        // Shared Geometries for ultra-fast 60 FPS instancing across cylinders
        const sleeveGeo = new THREE.CylinderGeometry(cylR * 1.06, cylR * 1.06, crankR * 2.2 + pistonH * 0.9, 18, 1, true);
        const pistonGeo = new THREE.CylinderGeometry(cylR * 0.90, cylR * 0.90, pistonH * 0.85, 18);
        const ringGeo = new THREE.CylinderGeometry(cylR * 0.93, cylR * 0.93, 0.005, 18);
        const rodGeo = createBevelBoxGeo(cylR * 0.34, rodLen * 0.94, cylR * 0.48, 0.004);
        const pinGeo = new THREE.CylinderGeometry(cylR * 0.24, cylR * 0.24, cylR * 1.45, 10);
        const webGeo = createCrankWebGeo(crankR, 0.012, 22);
        const camGeo = createCamLobeGeo(0.016, 0.014, 0.011, 20);
        const valveHeadGeo = new THREE.CylinderGeometry(cylR * 0.30, cylR * 0.30, 0.005, 12);
        const valveStemGeo = new THREE.CylinderGeometry(0.0035, 0.0035, 0.045, 8);
        const springGeo = createHelixSpringGeo(4, 0.011, 0.0022, 0.032);
        const flashGeo = new THREE.CylinderGeometry(cylR * 0.80, cylR * 0.80, 0.014, 14);

        const flashMat = new THREE.MeshBasicMaterial({
          color: 0xfb923c,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });

        // Translucent Cutaway Bank Shells + Heads + Valve Covers + Camshafts
        for (const bSide of banks) {
          const bAng = bSide * bankTilt;
          const bankGrp = new THREE.Group();
          bankGrp.rotation.z = -bAng; // Tilt around Z axis toward +X or -X!

          const bankBox = new THREE.Mesh(
            createBevelBoxGeo(cylR * 2.5, deckDist * 0.68, blockLen * 0.96, 0.015),
            blockCutawayMat
          );
          bankBox.position.y = crankR + rodLen * 0.65;
          bankGrp.add(bankBox);

          const headBox = new THREE.Mesh(
            createBevelBoxGeo(cylR * 2.6, 0.068, blockLen * 0.98, 0.012),
            blockCutawayMat
          );
          headBox.position.y = deckDist + 0.036;
          bankGrp.add(headBox);

          const vCover = new THREE.Mesh(
            createBevelBoxGeo(cylR * 2.45, 0.036, blockLen * 0.94, 0.012),
            valveCoverMat
          );
          vCover.position.y = deckDist + 0.088;
          bankGrp.add(vCover);

          // Twin DOHC Camshaft Bars + Front Cam Timing Sprockets
          for (const camX of [-cylR * 0.56, cylR * 0.56]) {
            const camBar = new THREE.Mesh(
              new THREE.CylinderGeometry(0.009, 0.009, blockLen * 1.02, 10),
              cncSteelMat
            );
            camBar.rotation.x = Math.PI / 2;
            camBar.position.set(camX, deckDist + 0.056, 0);
            bankGrp.add(camBar);

            const camGearZ = pt.layout === 'rear' ? -blockLen * 0.53 : blockLen * 0.53;
            const camGear = new THREE.Mesh(createGearGeo(16, 0.022, 0.028, 0.014), darkMetalMat);
            camGear.rotation.y = Math.PI / 2;
            camGear.position.set(camX, deckDist + 0.056, camGearZ);
            bankGrp.add(camGear);
            kin.pulleys.push({ mesh: camGear, speedMult: 0.5 });
          }

          engineGroup.add(bankGrp);

          // Build Each Cylinder's Live Piston, Rings, Conrod, CrankWeb, Cams, Valves & Flash
          for (let c = 0; c < perBank; c++) {
            const cz = lerp(-blockLen * 0.38, blockLen * 0.38, perBank === 1 ? 0.5 : c / (perBank - 1));
            const phase = ((c + (bSide > 0 ? 0.5 : 0)) / Math.max(1, perBank)) * Math.PI * 2;

            // Honed Translucent Cylinder Sleeve
            const sleeve = new THREE.Mesh(sleeveGeo, sleeveCutawayMat);
            sleeve.position.set(0, crankR + rodLen * 0.72, cz);
            bankGrp.add(sleeve);

            // Spark Coil-on-Plug Pack on top of Valve Cover
            const coil = new THREE.Mesh(createBevelBoxGeo(0.024, 0.026, 0.026, 0.005), darkMetalMat);
            coil.position.set(0, deckDist + 0.114, cz);
            bankGrp.add(coil);

            // Crankshaft Counterweight Webs flanking rod journal (in engineGroup frame)
            const webPivot = new THREE.Group();
            webPivot.position.set(0, 0, cz);
            for (const wOff of [-0.016, 0.016]) {
              const web = new THREE.Mesh(webGeo, darkMetalMat);
              web.rotation.y = Math.PI / 2;
              web.position.z = wOff;
              webPivot.add(web);
            }
            engineGroup.add(webPivot);

            // Conrod Group
            const rodGrp = new THREE.Group();
            rodGrp.position.set(0, 0, cz);
            const rodBeam = new THREE.Mesh(rodGeo, cncSteelMat);
            rodGrp.add(rodBeam);
            const bigCap = new THREE.Mesh(new THREE.CylinderGeometry(cylR * 0.38, cylR * 0.38, 0.022, 12), brassMat);
            bigCap.rotation.x = Math.PI / 2;
            bigCap.position.y = -rodLen * 0.46;
            rodGrp.add(bigCap);
            engineGroup.add(rodGrp);

            // Forged Piston + 3 Rings + Wrist Pin
            const pisGrp = new THREE.Group();
            pisGrp.position.set(0, 0, cz);
            pisGrp.rotation.z = -bAng;
            const pisBody = new THREE.Mesh(pistonGeo, cncSteelMat);
            pisGrp.add(pisBody);
            for (let r = 0; r < 2; r++) {
              const ring = new THREE.Mesh(ringGeo, r === 0 ? cncSteelMat : brassMat);
              ring.position.y = pistonH * (0.28 - r * 0.18);
              pisGrp.add(ring);
            }
            const wristPin = new THREE.Mesh(pinGeo, darkMetalMat);
            wristPin.rotation.x = Math.PI / 2;
            wristPin.position.y = -pistonH * 0.10;
            pisGrp.add(wristPin);
            engineGroup.add(pisGrp);

            // Combustion Flash Glow Disc inside Cylinder Top
            const flashMesh = new THREE.Mesh(flashGeo, flashMat.clone());
            flashMesh.position.set(0, deckDist - 0.012, cz);
            bankGrp.add(flashMesh);

            kin.pistons.push({
              pisGrp,
              rodGrp,
              webPivot,
              flashMesh,
              angle: bAng,
              phase,
              crankR,
              rodLen,
              pistonH,
              fireShift: c % 2 === 1 ? Math.PI * 2 : 0,
            });

            // DOHC Cam Lobes + Valves + Helical Valve Springs
            for (const camSide of [-1, 1]) {
              const cxLocal = camSide * cylR * 0.56;
              const camLobe = new THREE.Mesh(camGeo, cncSteelMat);
              camLobe.rotation.y = Math.PI / 2;
              camLobe.position.set(cxLocal, deckDist + 0.056, cz);
              bankGrp.add(camLobe);

              const vPhase = phase * 0.5 + (camSide > 0 ? 0 : 2.1);
              kin.cams.push({ mesh: camLobe, phase: vPhase });

              const valveGrp = new THREE.Group();
              valveGrp.position.set(cxLocal * 0.72, deckDist + 0.01, cz);
              const vHead = new THREE.Mesh(valveHeadGeo, cncSteelMat);
              valveGrp.add(vHead);
              const vStem = new THREE.Mesh(valveStemGeo, cncSteelMat);
              vStem.position.y = 0.022;
              valveGrp.add(vStem);
              bankGrp.add(valveGrp);

              const vSpring = new THREE.Mesh(springGeo, springMat);
              vSpring.position.set(cxLocal * 0.72, deckDist + 0.020, cz);
              bankGrp.add(vSpring);

              kin.valves.push({
                valveGrp,
                vSpring,
                baseY: deckDist + 0.01,
                phase: vPhase,
              });
            }
          }
        }

        // Top Induction (Supercharger, Velocity Stacks, or Carbon Plenum)
        if (pt.induction === 'supercharged') {
          const blower = new THREE.Mesh(createBevelBoxGeo(0.18, 0.095, blockLen * 0.78, 0.020), cncSteelMat);
          blower.position.set(0, 0.27, 0);
          engineGroup.add(blower);
          for (let rib = -3; rib <= 3; rib++) {
            const fin = new THREE.Mesh(createBevelBoxGeo(0.195, 0.012, 0.014, 0.003), darkMetalMat);
            fin.position.set(0, 0.325, rib * (blockLen * 0.09));
            engineGroup.add(fin);
          }
          const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.040, 0.14, 14), cncSteelMat);
          snout.rotation.x = Math.PI / 2;
          snout.position.set(0, 0.27, blockLen * 0.45);
          engineGroup.add(snout);
          const blowerPulley = new THREE.Mesh(createGearGeo(16, 0.036, 0.044, 0.022), darkMetalMat);
          blowerPulley.rotation.y = Math.PI / 2;
          blowerPulley.position.set(0, 0.27, blockLen * 0.53);
          engineGroup.add(blowerPulley);
          kin.pulleys.push({ mesh: blowerPulley, speedMult: 1.8 });
        } else if (pt.induction === 'na' && (car.year < 1978 || pt.engineFamily === 'v12')) {
          const stackMat = car.year < 1978 ? cncSteelMat : carbonInternalMat;
          for (const side of banks) {
            for (let c = 0; c < Math.min(perBank, 6); c++) {
              const cz = lerp(-blockLen * 0.34, blockLen * 0.34, c / Math.max(1, Math.min(perBank, 6) - 1));
              const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.012, 0.08, 12), stackMat);
              stack.position.set(side * 0.055, 0.28, cz);
              stack.rotation.z = side * 0.16;
              engineGroup.add(stack);
            }
          }
        } else {
          const plenum = new THREE.Mesh(
            createBevelBoxGeo(isFlat ? 0.26 : 0.20, 0.075, blockLen * 0.84, 0.020),
            pt.layout === 'mid' ? carbonInternalMat : castAlumMat
          );
          plenum.position.set(0, isFlat ? 0.20 : 0.27, 0);
          engineGroup.add(plenum);
        }
      }

      // Front Crank Harmonic Damper Pulley + Alternator + Belt
      const pulleyZ = pt.layout === 'rear' ? -blockLen * 0.53 : blockLen * 0.53;
      const crankPulley = new THREE.Mesh(createGearGeo(20, 0.044, 0.052, 0.022), darkMetalMat);
      crankPulley.rotation.y = Math.PI / 2;
      crankPulley.position.set(0, 0, pulleyZ);
      engineGroup.add(crankPulley);
      kin.pulleys.push({ mesh: crankPulley, speedMult: 1.0 });

      const alt = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.085, 16), castAlumMat);
      alt.rotation.x = Math.PI / 2;
      alt.position.set(0.13, 0.10, pulleyZ - (pt.layout === 'rear' ? -0.05 : 0.05));
      engineGroup.add(alt);
      const altCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.050, 0.050, 0.026, 16), copperMat);
      altCoil.rotation.x = Math.PI / 2;
      altCoil.position.copy(alt.position);
      engineGroup.add(altCoil);

      // Turbochargers with Real Spinning 7-Blade Impellers & Silicone-Coupled Charge Pipes!
      if (pt.induction === 'twin_turbo' || pt.induction === 'quad_turbo' || pt.induction === 'turbo') {
        const count = pt.induction === 'quad_turbo' ? 4 : pt.induction === 'twin_turbo' ? 2 : 1;
        const positions =
          count === 4
            ? [[-0.25, 0.12, 0.13], [0.25, 0.12, 0.13], [-0.25, 0.12, -0.13], [0.25, 0.12, -0.13]]
            : count === 2
              ? [[-0.24, 0.11, -0.02], [0.24, 0.11, -0.02]]
              : [[-0.21, 0.12, 0.04]];

        for (const [tx, ty, tz] of positions) {
          const tGrp = new THREE.Group();
          tGrp.position.set(tx, ty, tz);
          if (pt.layout === 'mid' || pt.layout === 'rear') tGrp.rotation.y = Math.PI;

          const rT = 0.052;
          const comp = new THREE.Mesh(new THREE.TorusGeometry(rT, rT * 0.40, 12, 20), cncSteelMat);
          tGrp.add(comp);
          const turb = new THREE.Mesh(new THREE.TorusGeometry(rT * 0.90, rT * 0.36, 12, 20), titaniumExhaustMat);
          turb.position.z = -rT * 0.85;
          tGrp.add(turb);
          const chra = new THREE.Mesh(new THREE.CylinderGeometry(rT * 0.42, rT * 0.42, rT * 0.9, 12), darkMetalMat);
          chra.rotation.x = Math.PI / 2;
          chra.position.z = -rT * 0.38;
          tGrp.add(chra);

          const impeller = createImpellerGroup(rT * 0.72, 7, brassMat, cncSteelMat);
          impeller.position.z = rT * 0.18;
          tGrp.add(impeller);
          kin.impellers.push(impeller);

          engineGroup.add(tGrp);

          // Coupled aluminum charge pipe with blue silicone coupler + stainless clamps!
          engineGroup.add(createCoupledPipeGroup(
            [
              [tx, ty + 0.04, tz],
              [tx * 0.72, ty + 0.15, tz],
              [tx * 0.28, 0.27, tz],
            ],
            0.018,
            cncSteelMat,
            [0],
            siliconeBlueMat,
            cncSteelMat
          ));
        }
      }

      if (pt.isHybrid) {
        const kersMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.075, 20), copperMat);
        kersMotor.rotation.x = Math.PI / 2;
        kersMotor.position.set(0, 0.02, pt.layout === 'mid' ? -blockLen * 0.56 : -blockLen * 0.55);
        engineGroup.add(kersMotor);

        const kersBat = new THREE.Mesh(createBevelBoxGeo(0.36, 0.10, 0.22, 0.016), hvOrangeMat);
        kersBat.position.set(0, -0.02, pt.layout === 'mid' ? blockLen * 0.68 : -blockLen * 0.85);
        engineGroup.add(kersBat);
      }

      eg.add(engineGroup);
    }
  }

  // =========================================================================
  // 3. TRANSLUCENT CUTAWAY GEARBOX WITH MESHED TOOTHED GEARS + DRIVESHAFT
  // =========================================================================
  {
    const dg = subsystems.drivetrain;

    if (!pt.isEV) {
      const gbLen = 0.42;
      const gbY = floorY + 0.16;

      // Translucent cutaway gearbox shell + flywheel bellhousing
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.155, 0.14, 18), gearboxCutawayMat);
      bell.rotation.x = Math.PI / 2;
      bell.position.set(0, gbY, pt.gearboxZ + gbLen * 0.42 * (pt.layout === 'front' ? 1 : -1));
      dg.add(bell);

      // Toothed Flywheel inside Bellhousing
      const fwGear = new THREE.Mesh(createGearGeo(26, 0.115, 0.130, 0.026), darkMetalMat);
      fwGear.rotation.y = Math.PI / 2;
      fwGear.position.copy(bell.position);
      dg.add(fwGear);
      kin.pulleys.push({ mesh: fwGear, speedMult: 1.0 });

      const gbCase = new THREE.Mesh(createBevelBoxGeo(0.22, 0.21, gbLen, 0.025), gearboxCutawayMat);
      gbCase.position.set(0, gbY, pt.gearboxZ);
      dg.add(gbCase);

      // Main Input Shaft + Layshaft + 5 Rotating Meshed Gear Pairs inside!
      const inShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, gbLen * 0.92, 12), cncSteelMat);
      inShaft.rotation.x = Math.PI / 2;
      inShaft.position.set(0, gbY + 0.032, pt.gearboxZ);
      dg.add(inShaft);

      const layShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, gbLen * 0.86, 12), cncSteelMat);
      layShaft.rotation.x = Math.PI / 2;
      layShaft.position.set(0, gbY - 0.042, pt.gearboxZ);
      dg.add(layShaft);

      for (let gi = 0; gi < 5; gi++) {
        const gz = lerp(pt.gearboxZ - gbLen * 0.34, pt.gearboxZ + gbLen * 0.34, gi / 4);
        const rTop = 0.026 + gi * 0.006;
        const rBot = 0.072 - rTop;

        const gTop = new THREE.Mesh(createGearGeo(16, rTop * 0.85, rTop, 0.018), cncSteelMat);
        gTop.rotation.y = Math.PI / 2;
        gTop.position.set(0, gbY + 0.032, gz);
        dg.add(gTop);
        kin.gears.push({ mesh: gTop, speedMult: 1.0 });

        const gBot = new THREE.Mesh(createGearGeo(18, rBot * 0.85, rBot, 0.018), gi % 2 === 0 ? castAlumMat : brassMat);
        gBot.rotation.y = Math.PI / 2;
        gBot.position.set(0, gbY - 0.042, gz);
        dg.add(gBot);
        kin.gears.push({ mesh: gBot, speedMult: -0.78 });
      }
    }

    const addAxleDiff = (axleZ, hasDiff = true) => {
      if (hasDiff && !pt.isEV) {
        const diff = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), darkMetalMat);
        diff.scale.set(1.1, 0.9, 1.0);
        diff.position.set(0, wheelR, axleZ);
        dg.add(diff);
      }
      for (const sx of [-1, 1]) {
        const halfShaft = makeStrut(
          new THREE.Vector3(sx * 0.10, wheelR, axleZ),
          new THREE.Vector3(sx * trackHalfX, wheelR, axleZ),
          0.020,
          cncSteelMat,
          10
        );
        dg.add(halfShaft);
        kin.spinDriveshafts.push(halfShaft);

        for (const cx of [0.14, trackHalfX - 0.08]) {
          const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.028, 0.06, 12), rubberMat);
          boot.rotation.z = Math.PI / 2;
          boot.position.set(sx * cx, wheelR, axleZ);
          dg.add(boot);
        }
      }
    };

    if (pt.drivetrain === 'AWD') {
      addAxleDiff(pt.zFront, true);
      addAxleDiff(pt.zRear, true);
    } else if (pt.drivetrain === 'FWD') {
      addAxleDiff(pt.zFront, true);
    } else {
      addAxleDiff(pt.zRear, true);
    }

    if (!pt.isEV && pt.layout === 'front' && pt.drivetrain !== 'FWD') {
      const ds = makeStrut(
        new THREE.Vector3(0, floorY + 0.19, pt.gearboxZ - 0.18),
        new THREE.Vector3(0, wheelR, pt.zRear + 0.08),
        0.026,
        carbonInternalMat,
        12
      );
      dg.add(ds);
      kin.spinDriveshafts.push(ds);
    } else if (!pt.isEV && pt.drivetrain === 'AWD' && (pt.layout === 'mid' || pt.layout === 'rear')) {
      const frontProp = makeStrut(
        new THREE.Vector3(0, floorY + 0.17, pt.zCabRear),
        new THREE.Vector3(0, wheelR, pt.zFront - 0.08),
        0.024,
        carbonInternalMat,
        12
      );
      dg.add(frontProp);
      kin.spinDriveshafts.push(frontProp);
    }
  }

  // =========================================================================
  // 4. DOUBLE-WISHBONE SUSPENSION, COILOVERS, SWAY BARS & STEERING RACK
  // =========================================================================
  {
    const sg = subsystems.suspension;

    for (const axleZ of [pt.zFront, pt.zRear]) {
      const isFront = axleZ === pt.zFront;
      const inX = W * 0.21;
      const outX = trackHalfX - 0.04;

      sg.add(makeTube(
        [
          new THREE.Vector3(-outX * 0.78, wheelR + 0.05, axleZ + (isFront ? -0.11 : 0.11)),
          new THREE.Vector3(-inX, wheelR - 0.04, axleZ + (isFront ? -0.14 : 0.14)),
          new THREE.Vector3(inX, wheelR - 0.04, axleZ + (isFront ? -0.14 : 0.14)),
          new THREE.Vector3(outX * 0.78, wheelR + 0.05, axleZ + (isFront ? -0.11 : 0.11)),
        ],
        0.012,
        springMat,
        18
      ));

      for (const sx of [-1, 1]) {
        const upright = new THREE.Mesh(createBevelBoxGeo(0.052, 0.21, 0.11, 0.01), castAlumMat);
        upright.position.set(sx * outX, wheelR, axleZ);
        sg.add(upright);

        sg.add(makeStrut(
          new THREE.Vector3(sx * inX, wheelR - 0.07, axleZ - 0.14),
          new THREE.Vector3(sx * outX, wheelR - 0.08, axleZ),
          0.014,
          darkMetalMat
        ));
        sg.add(makeStrut(
          new THREE.Vector3(sx * inX, wheelR - 0.07, axleZ + 0.14),
          new THREE.Vector3(sx * outX, wheelR - 0.08, axleZ),
          0.014,
          darkMetalMat
        ));
        sg.add(makeStrut(
          new THREE.Vector3(sx * (inX + 0.04), wheelR + 0.09, axleZ - 0.11),
          new THREE.Vector3(sx * outX, wheelR + 0.09, axleZ),
          0.012,
          darkMetalMat
        ));
        sg.add(makeStrut(
          new THREE.Vector3(sx * (inX + 0.04), wheelR + 0.09, axleZ + 0.11),
          new THREE.Vector3(sx * outX, wheelR + 0.09, axleZ),
          0.012,
          darkMetalMat
        ));

        const shockBot = new THREE.Vector3(sx * (outX - 0.07), wheelR - 0.03, axleZ);
        const shockTop = new THREE.Vector3(sx * (inX + 0.06), wheelR + 0.30, axleZ);
        sg.add(makeStrut(shockBot, shockTop, 0.015, cncSteelMat, 10));

        const coilStart = shockBot.clone().lerp(shockTop, 0.16);
        const coilEnd = shockBot.clone().lerp(shockTop, 0.86);
        const coilDir = new THREE.Vector3().subVectors(coilEnd, coilStart);
        const coilMesh = new THREE.Mesh(
          createHelixSpringGeo(6, 0.036, 0.0085, coilDir.length()),
          springMat
        );
        coilMesh.position.copy(coilStart);
        coilMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), coilDir.normalize());
        sg.add(coilMesh);
      }
    }

    const rackZ = pt.zFront - 0.14;
    const rack = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, W * 0.56, 12), darkMetalMat);
    rack.rotation.z = Math.PI / 2;
    rack.position.set(0, wheelR - 0.02, rackZ);
    sg.add(rack);

    for (const sx of [-1, 1]) {
      sg.add(makeStrut(
        new THREE.Vector3(sx * (W * 0.28), wheelR - 0.02, rackZ),
        new THREE.Vector3(sx * (trackHalfX - 0.04), wheelR - 0.02, pt.zFront - 0.09),
        0.010,
        cncSteelMat
      ));
    }

    const dashZ = pt.zCabFront - 0.20;
    const steeringUpper = new THREE.Vector3(W * 0.17, g.beltline_height - 0.08, dashZ - 0.22);
    const steeringLower = new THREE.Vector3(W * 0.13, wheelR, rackZ + 0.04);
    sg.add(makeStrut(steeringUpper, steeringLower, 0.014, cncSteelMat, 10));
  }

  // =========================================================================
  // 5. RADIATORS, IMPELLER COOLING FANS, INTERCOOLER & SILICONE COOLANT PIPES
  // =========================================================================
  {
    const clg = subsystems.cooling;
    const radW = clamp(W * 0.44, 0.62, 0.96);
    const radH = clamp((g.nose_height - ride) * 0.68, 0.22, 0.38);
    const radY = ride + radH * 0.5 + 0.08;

    const radCore = new THREE.Mesh(createBevelBoxGeo(radW, radH, 0.05, 0.008), radiatorMat);
    radCore.position.set(0, radY, pt.radiatorZ);
    radCore.rotation.x = 0.24;
    clg.add(radCore);

    for (const sx of [-1, 1]) {
      const tank = new THREE.Mesh(createBevelBoxGeo(0.046, radH + 0.02, 0.065, 0.01), darkMetalMat);
      tank.position.set(sx * (radW / 2 + 0.02), radY, pt.radiatorZ);
      tank.rotation.x = 0.24;
      clg.add(tank);
    }

    for (const fx of [-radW * 0.24, radW * 0.24]) {
      const fanGrp = new THREE.Group();
      fanGrp.position.set(fx, radY, pt.radiatorZ - 0.045);
      fanGrp.rotation.x = 0.24;
      fanGrp.add(new THREE.Mesh(new THREE.TorusGeometry(radH * 0.36, 0.012, 8, 22), darkMetalMat));
      const imp = createImpellerGroup(radH * 0.33, 7, cncSteelMat, darkMetalMat);
      fanGrp.add(imp);
      kin.spinFans.push(imp);
      clg.add(fanGrp);
    }

    for (const sx of [-1, 1]) {
      const targetZ = pt.layout === 'front' ? pt.engineZ + 0.18 : pt.engineZ;
      const sideX = sx * (pt.layout === 'front' ? 0.18 : W * 0.27);
      clg.add(createCoupledPipeGroup(
        [
          [sx * (radW * 0.40), radY, pt.radiatorZ - 0.05],
          [sideX, floorY + 0.11, pt.zFront - 0.20],
          [sideX, floorY + 0.11, (pt.zFront + targetZ) / 2],
          [sx * 0.14, floorY + 0.25, targetZ],
        ],
        0.015,
        cncSteelMat,
        [0, 2],
        sx > 0 ? siliconeBlueMat : hvOrangeMat,
        cncSteelMat
      ));
    }

    if (pt.layout === 'front' && (pt.induction === 'turbo' || pt.induction === 'twin_turbo')) {
      const fmic = new THREE.Mesh(createBevelBoxGeo(radW * 0.86, radH * 0.56, 0.065, 0.012), cncSteelMat);
      fmic.position.set(0, ride + 0.16, pt.zMax - 0.14);
      clg.add(fmic);
    }
  }

  // =========================================================================
  // 6. TITANIUM EXHAUST HEADERS, CATALYTIC CONVERTERS & MUFFLERS
  // =========================================================================
  if (!pt.isEV) {
    const exg = subsystems.exhaust;
    const exY = floorY + 0.06;
    const tailZ = pt.zMin + 0.10;
    const exStyle = g.exhaust_style || 'quad_round';

    for (const sx of [-1, 1]) {
      const bankX = sx * 0.18;
      for (let h = -1; h <= 1; h++) {
        exg.add(makeTube(
          [
            new THREE.Vector3(bankX, floorY + 0.24, pt.engineZ + h * 0.11),
            new THREE.Vector3(bankX + sx * 0.09, floorY + 0.18, pt.engineZ + h * 0.07),
            new THREE.Vector3(bankX * 0.72, exY + 0.03, pt.engineZ - 0.22),
          ],
          0.015,
          titaniumExhaustMat,
          10
        ));
      }

      const midStartZ = pt.engineZ - 0.22;
      const midEndZ = Math.max(tailZ + 0.35, pt.zRear - 0.10);

      if (exStyle === 'side_pipes') {
        exg.add(makeTube(
          [
            new THREE.Vector3(bankX * 0.72, exY + 0.03, midStartZ),
            new THREE.Vector3(sx * (halfW - 0.08), exY, pt.zCabFront - 0.15),
            new THREE.Vector3(sx * (halfW + 0.01), ride + 0.04, pt.zCabRear + 0.05),
          ],
          0.022,
          titaniumExhaustMat,
          14
        ));
      } else {
        const pipeX = sx * 0.11;
        exg.add(makeTube(
          [
            new THREE.Vector3(bankX * 0.72, exY + 0.03, midStartZ),
            new THREE.Vector3(pipeX, exY, lerp(midStartZ, midEndZ, 0.5)),
            new THREE.Vector3(pipeX, exY + 0.02, midEndZ),
          ],
          0.022,
          titaniumExhaustMat,
          14
        ));

        const catCan = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.22, 14), castAlumMat);
        catCan.rotation.x = Math.PI / 2;
        catCan.position.set(pipeX, exY + 0.01, lerp(midStartZ, midEndZ, 0.35));
        exg.add(catCan);

        const mufX = exStyle.includes('center') || exStyle.includes('hex') ? 0 : sx * W * 0.22;
        if (sx === 1 || !(exStyle.includes('center') || exStyle.includes('hex'))) {
          const muf = new THREE.Mesh(createBevelBoxGeo(0.24, 0.11, 0.28, 0.022), cncSteelMat);
          muf.position.set(mufX, ride + 0.13, tailZ + 0.22);
          exg.add(muf);
        }
      }
    }
  }

  // Isolate per-subsystem material clones for clean raycast & highlight/dimming
  Object.entries(subsystems).forEach(([sysKey, grp]) => {
    const cloneMap = new Map();
    grp.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      if (!cloneMap.has(obj.material)) {
        cloneMap.set(obj.material, obj.material.clone());
      }
      obj.material = cloneMap.get(obj.material);
      obj.userData.autopsySubsystem = sysKey;
      obj.userData.baseOpacity = obj.material.opacity ?? 1;
      obj.userData.baseTransparent = Boolean(obj.material.transparent);
      obj.userData.baseEmissiveIntensity = obj.material.emissiveIntensity ?? 0;
    });
  });

  const enginePlacementText =
    pt.layout === 'ev'
      ? 'Plataforma Skateboard (Motores nos Eixos)'
      : pt.layout === 'mid'
        ? 'Central-Traseiro Longitudinal'
        : pt.layout === 'rear'
          ? 'Traseiro (Sobre o Eixo Posterior)'
          : 'Dianteiro Longitudinal';

  const inductionText =
    pt.induction === 'electric'
      ? 'Tração 100% Elétrica + Inversores SiC'
      : pt.induction === 'quad_turbo'
        ? 'Sobre-alimentação Quad-Turbo + Intercoolers'
        : pt.induction === 'twin_turbo'
          ? 'Biturbo Sequencial/Paralelo + Intercooler'
          : pt.induction === 'turbo'
            ? 'Turbocompressor + Intercooler Frontal'
            : pt.induction === 'supercharged'
              ? 'Compressor Volumétrico (Supercharger) por Correia'
              : 'Admissão Atmosférica de Alta Rotação';

  const info = {
    powertrain: pt,
    subsystems: {
      all: {
        title: 'Anatomia Completa',
        subtitle: `${car.brand} ${car.model} (${car.year})`,
        details: [
          ['Arquitetura', enginePlacementText],
          ['Propulsão', car.engine],
          ['Transmissão', car.transmission],
          ['Estrutura', pt.isMonocoque ? 'Monocoque Carbono + Subchassis Tubular' : 'Chassis Reforçado + Subframes'],
        ],
      },
      engine: {
        title: pt.isEV ? 'Motores Elétricos & Inversores' : 'Motor & Cinemática Interna',
        subtitle: car.engine,
        details: [
          ['Posição', enginePlacementText],
          ['Alimentação', inductionText],
          ['Potência / Binário', `${car.horsepower} cv • ${car.torque_nm} Nm`],
          ['Cinemática', pt.isEV ? 'Estator Cobre Hairpin + Rotor Ímanes' : 'Pistões, Bielas, Cambota & Cames DOHC Ativos'],
        ],
      },
      drivetrain: {
        title: 'Transmissão, Diferenciais & Veios',
        subtitle: `${car.drivetrain} • ${car.transmission}`,
        details: [
          ['Tração', car.drivetrain === 'AWD' ? 'Integral (4 Rodas Motrizes)' : car.drivetrain === 'FWD' ? 'Dianteira' : 'Traseira'],
          ['Caixa de Velocidades', car.transmission],
          ['Carretos & Veio', pt.isEV ? 'Redução Direta nos Eixos' : '5 Pares de Carretos Dentados + Veio'],
          ['Aceleração 0–100', `${car.zero_to_100} s`],
        ],
      },
      suspension: {
        title: 'Suspensão, Direção & Travagem',
        subtitle: 'Triângulos Duplos + Coilovers + Pinças Brembo',
        details: [
          ['Geometria', 'Duplo Triângulo Independente (4 Rodas)'],
          ['Amortecimento', 'Coilovers Helicoidais + Barras Estabilizadoras'],
          ['Direção', 'Cremalheira Direta com Coluna Articulada'],
          ['Travões', 'Discos Ventilados/Perfurados + Pinças Curvas'],
        ],
      },
      cooling: {
        title: 'Arrefecimento & Gestão Térmica',
        subtitle: pt.isEV ? 'Circuito Líquido de Bateria & Inversores' : 'Radiador Alumínio + Ventoinhas 7 Pás + Silicone',
        details: [
          ['Radiador Principal', 'Núcleo em Alumínio com Dupla Ventoinha'],
          ['Sobrealimentação', pt.induction.includes('turbo') ? 'Intercooler Ar-Ar + Acopladores Silicone' : 'Fluxo Direto de Admissão'],
          ['Canalização', 'Tubagens Longitudinais com Abraçadeiras Inox'],
        ],
      },
      exhaust: {
        title: 'Sistema de Escape & Catalisadores',
        subtitle: pt.isEV ? 'Sem Escape (Piso Plano Aerodinâmico)' : 'Coletores Tubulares + Catalisadores + Panela Final',
        details: [
          ['Coletores', pt.isEV ? 'N/A (Motorização Elétrica)' : 'Tubulares em Inconel / Titânio'],
          ['Tratamento', pt.isEV ? 'N/A' : 'Duplo Catalisador Metálico de Alto Fluxo'],
          ['Saída Final', g.exhaust_style || 'Configuração Desportiva'],
        ],
      },
      chassis: {
        title: pt.isMonocoque ? 'Monocoque & Célula de Energia' : 'Chassis Estrutural & Energia',
        subtitle: `${car.weight_kg} kg • ${pt.isEV ? 'Bateria Lítio-Ião Skateboard' : 'Depósito Kevlar / Célula Combustível'}`,
        details: [
          ['Célula Central', pt.isMonocoque ? 'Banheira em Fibra de Carbono' : 'Longarinas e Travessas em Aço/Alumínio'],
          ['Segurança', 'Vigas de Absorção de Impacto Dianteira & Traseira'],
          ['Energia', pt.isEV ? 'Células Lítio-Ião + Barramento Cobre + Cabos HV' : 'Célula de Combustível + ECU + Pedaleira CNC'],
          ['Peso Total', `${car.weight_kg} kg`],
        ],
      },
    },
  };

  /**
   * Advances real-time mechanical kinematics by crank delta angle `dCrank`.
   */
  function updateKinematics(crankAngle, dt, timeSec) {
    // 1. Crankshafts
    for (const cs of kin.crankshafts) {
      cs.rotation.z = -crankAngle;
    }

    // 2. Pistons, Conrods, Crank Counterweights & Combustion Flash
    for (const p of kin.pistons) {
      const phi = crankAngle + p.phase;
      const xPin = p.crankR * Math.sin(phi);
      const yPin = p.crankR * Math.cos(phi);
      const uPin = p.crankR * Math.cos(phi - p.angle);
      const vPin = p.crankR * Math.sin(phi - p.angle);
      const uPis = uPin + Math.sqrt(Math.max(1e-6, p.rodLen * p.rodLen - vPin * vPin));

      const xPis = uPis * Math.sin(p.angle);
      const yPis = uPis * Math.cos(p.angle);

      p.webPivot.rotation.z = -phi;
      p.pisGrp.position.x = xPis;
      p.pisGrp.position.y = yPis;

      p.rodGrp.position.x = (xPin + xPis) * 0.5;
      p.rodGrp.position.y = (yPin + yPis) * 0.5;
      p.rodGrp.rotation.z = -Math.atan2(xPis - xPin, yPis - yPin);

      // Combustion spark flash at TDC
      const cycleLen = Math.PI * 4;
      const raw = crankAngle + p.phase - p.angle + p.fireShift;
      const cyc = ((raw % cycleLen) + cycleLen) % cycleLen;
      if (cyc < 0.65 && p.flashMesh?.material) {
        const intensity = 1 - cyc / 0.65;
        p.flashMesh.material.opacity = 0.72 * intensity;
      } else if (p.flashMesh?.material) {
        p.flashMesh.material.opacity = 0;
      }
    }

    // 3. Wankel Rotors
    for (const w of kin.rotorsWankel) {
      const phi = crankAngle + w.phase;
      const ex = w.ecc * Math.sin(phi);
      const ey = w.ecc * Math.cos(phi);
      w.rotor.position.x = ex;
      w.rotor.position.y = ey;
      w.rotor.rotation.x = -phi / 3.0;
      w.gear.position.x = ex;
      w.gear.position.y = ey;
      w.gear.rotation.x = -phi / 3.0;
    }

    // 4. DOHC Cam Lobes & Actuating Valves + Springs
    for (const cam of kin.cams) {
      cam.mesh.rotation.z = -(crankAngle * 0.5 + cam.phase);
    }
    for (const v of kin.valves) {
      const camAng = crankAngle * 0.5 + v.phase;
      const lift = Math.pow(Math.max(0, Math.sin(camAng)), 2) * 0.015;
      v.valveGrp.position.y = v.baseY - lift;
      v.vSpring.scale.y = Math.max(0.45, 1.0 - lift * 22);
    }

    // 5. Timing Pulleys, Flywheel & Meshed Gearbox Gears
    for (const pul of kin.pulleys) {
      pul.mesh.rotation.z = -crankAngle * pul.speedMult;
    }
    for (const gr of kin.gears) {
      gr.mesh.rotation.z = -crankAngle * gr.speedMult;
    }

    // 6. Turbo Impellers & EV Rotors & Cooling Fans
    for (const imp of kin.impellers) {
      imp.rotation.z += dt * 16.0;
    }
    for (const evR of kin.evRotors) {
      evR.rotation.x += dt * 10.0;
    }
    for (const fan of kin.spinFans) {
      fan.rotation.z += dt * 11.0;
    }

    // 7. EV HV Conduit Pulse Spheres
    for (const hp of kin.hvPulses) {
      const t = (timeSec * 0.75 + hp.offset) % 1.0;
      hp.mesh.position.copy(hp.curve.getPointAt(t));
    }
  }

  return {
    group: root,
    subsystems,
    spinDriveshafts: kin.spinDriveshafts,
    spinFans: kin.spinFans,
    updateKinematics,
    info,
    powertrain: pt,
  };
}
