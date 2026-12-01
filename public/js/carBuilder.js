import * as THREE from 'three';
import { getAutomotiveTextures } from './textures.js';
import { createBevelBoxGeo, createAirfoilWingGeo } from './meshKit.js';
import { buildAutopsyInternals } from './autopsy3d.js';
import { getCarDesignDNA } from './carDesignDNA.js';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (t) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

function createLoftGeometry(rings, capFront = false, capRear = false) {
  const ringCount = rings.length;
  const ptsPerRing = rings[0].length;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i < ringCount; i++) {
    const v = i / Math.max(1, ringCount - 1);
    for (let j = 0; j < ptsPerRing; j++) {
      const p = rings[i][j];
      positions.push(p[0], p[1], p[2]);
      uvs.push(j / Math.max(1, ptsPerRing - 1), v);
    }
  }

  for (let i = 0; i < ringCount - 1; i++) {
    const rowA = i * ptsPerRing;
    const rowB = (i + 1) * ptsPerRing;
    for (let j = 0; j < ptsPerRing - 1; j++) {
      const a = rowA + j;
      const b = rowB + j;
      const c = rowB + j + 1;
      const d = rowA + j + 1;
      indices.push(a, b, d);
      indices.push(d, b, c);
    }
  }

  if (capFront) {
    const frontRing = rings[0];
    let cx = 0, cy = 0, cz = 0;
    for (const p of frontRing) {
      cx += p[0]; cy += p[1]; cz += p[2];
    }
    const centerIdx = positions.length / 3;
    positions.push(cx / ptsPerRing, cy / ptsPerRing, cz / ptsPerRing);
    uvs.push(0.5, 0);
    for (let j = 0; j < ptsPerRing - 1; j++) {
      indices.push(centerIdx, j, j + 1);
    }
  }

  if (capRear) {
    const rearRing = rings[ringCount - 1];
    let cx = 0, cy = 0, cz = 0;
    for (const p of rearRing) {
      cx += p[0]; cy += p[1]; cz += p[2];
    }
    const centerIdx = positions.length / 3;
    positions.push(cx / ptsPerRing, cy / ptsPerRing, cz / ptsPerRing);
    uvs.push(0.5, 1);
    const base = (ringCount - 1) * ptsPerRing;
    for (let j = 0; j < ptsPerRing - 1; j++) {
      indices.push(centerIdx, base + j + 1, base + j);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createSurfacePatchGeometry(rows, doubleSided = false) {
  const rowCount = rows.length;
  const colCount = rows[0].length;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i < rowCount; i++) {
    const v = i / Math.max(1, rowCount - 1);
    for (let j = 0; j < colCount; j++) {
      const p = rows[i][j];
      positions.push(p[0], p[1], p[2]);
      uvs.push(j / Math.max(1, colCount - 1), v);
    }
  }

  for (let i = 0; i < rowCount - 1; i++) {
    for (let j = 0; j < colCount - 1; j++) {
      const a = i * colCount + j;
      const b = (i + 1) * colCount + j;
      const c = (i + 1) * colCount + (j + 1);
      const d = i * colCount + (j + 1);
      indices.push(a, b, d);
      indices.push(d, b, c);
      if (doubleSided) {
        indices.push(a, d, b);
        indices.push(d, c, b);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function applyPaintFinish(material, hexColor, finish) {
  material.color.set(hexColor);
  material.iridescence = 0;
  switch (finish) {
    case 'matte':
      material.metalness = 0.28;
      material.roughness = 0.58;
      material.clearcoat = 0.18;
      material.clearcoatRoughness = 0.52;
      break;
    case 'pearl':
      material.metalness = 0.48;
      material.roughness = 0.14;
      material.clearcoat = 1.0;
      material.clearcoatRoughness = 0.025;
      material.iridescence = 0.56;
      material.iridescenceIOR = 1.42;
      break;
    case 'stainless':
      material.metalness = 0.95;
      material.roughness = 0.18;
      material.clearcoat = 0.28;
      material.clearcoatRoughness = 0.18;
      break;
    case 'solid':
      material.metalness = 0.12;
      material.roughness = 0.13;
      material.clearcoat = 1.0;
      material.clearcoatRoughness = 0.03;
      break;
    case 'metallic':
    default:
      material.metalness = 0.78;
      material.roughness = 0.17;
      material.clearcoat = 1.0;
      material.clearcoatRoughness = 0.03;
      break;
  }
  material.needsUpdate = true;
}

function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 126);
  grad.addColorStop(0.0, 'rgba(0, 0, 0, 0.96)');
  grad.addColorStop(0.52, 'rgba(0, 0, 0, 0.58)');
  grad.addColorStop(0.84, 'rgba(0, 0, 0, 0.16)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

const CONTACT_SHADOW_TEX = createContactShadowTexture();

/**
 * Evaluates smooth continuous automotive body envelope & sectional control points
 * at longitudinal station `u` (0 = tail end, 1 = nose tip).
 */
function evaluateCarProfile(u, g, dna) {
  const L = g.length;
  const W = g.width;
  const H = g.height;
  const ride = g.ground_clearance;
  const halfW = W / 2;
  const zMin = -L / 2;
  const zMax = L / 2;
  const zFront = zMax - g.front_overhang;
  const zRear = zMin + g.rear_overhang;
  const wheelR = g.wheel_radius;

  const isBoxy = dna.archetype === 'suv_utility' || dna.archetype === 'pickup_truck';
  const isCyber = dna.archetype === 'cyber_origami';
  const isPickup = dna.archetype === 'pickup_truck';
  const isMidArch = dna.archetype === 'hyper_teardrop' || dna.archetype === 'wedge_sharp';
  const isPorsche = dna.archetype === 'porsche_911';

  const archR = wheelR * (isBoxy ? 1.24 : 1.18);
  const z = zMin + u * L;

  // 1. Planform width envelope: smooth nose taper, Coke-bottle waist, muscular rear haunches
  let widthScale = 1.0;
  if (u > 0.84) {
    const t = (u - 0.84) / 0.16;
    const curve = isCyber || dna.beltSharpness > 0.9 ? t * 0.92 : 1 - Math.sqrt(Math.max(0, 1 - t * t * 0.94));
    widthScale = lerp(0.99, dna.noseTaper, curve);
  } else if (u < 0.12) {
    const t = (0.12 - u) / 0.12;
    const curve = isCyber || dna.beltSharpness > 0.9 ? t * 0.92 : 1 - Math.sqrt(Math.max(0, 1 - t * t * 0.92));
    widthScale = lerp(0.99, dna.tailTaper, curve);
  } else if (u > 0.34 && u < 0.72) {
    const waist = Math.sin(((u - 0.34) / 0.38) * Math.PI);
    widthScale = 1.0 - waist * dna.waistPinch;
  } else if (u <= 0.34 && u >= 0.12) {
    const haunch = Math.sin(((u - 0.12) / 0.22) * Math.PI);
    widthScale = 1.0 + haunch * dna.rearHaunch;
  }

  // 2. Sculpted wheel arch flares around front & rear axles
  const frontDist = Math.abs(z - zFront) / (archR * 1.48);
  const rearDist = Math.abs(z - zRear) / (archR * 1.48);
  const flareCurve = (d) => {
    if (d >= 1) return 0;
    if (dna.archStyle === 'box_flare') return smoothstep(1 - d * d) * 0.95;
    if (dna.archStyle === 'trapezoid') return clamp(1.3 - d * 1.3, 0, 1);
    return Math.cos(d * Math.PI * 0.5);
  };
  const archFlare =
    flareCurve(frontDist) * dna.flareStrength +
    flareCurve(rearDist) * (dna.flareStrength * (isPorsche || dna.rearHaunch > 0.05 ? 1.25 : 1.05));

  // 3. Longitudinal Upper Beltline & Fender Crown Elevation
  const cabStart = g.cabin_start;
  const cabEnd = g.cabin_end;
  let upperY;

  if (isCyber) {
    if (u >= 0.88) upperY = lerp(g.hood_height, g.nose_height, (u - 0.88) / 0.12);
    else if (u >= cabStart) upperY = lerp(g.beltline_height, g.hood_height, (u - cabStart) / (0.88 - cabStart));
    else upperY = lerp(g.rear_deck_height, g.beltline_height, u / cabStart);
  } else if (u > 0.91) {
    const t = (u - 0.91) / 0.09;
    upperY = lerp(g.hood_height * 0.94, g.nose_height, smoothstep(t));
  } else if (u >= cabStart) {
    const t = (u - cabStart) / (0.91 - cabStart);
    upperY = lerp(g.beltline_height, g.hood_height * 0.94, smoothstep(t));
  } else if (u >= cabEnd) {
    const t = (cabStart - u) / Math.max(0.05, cabStart - cabEnd);
    upperY = lerp(g.beltline_height, g.rear_deck_height, smoothstep(t));
  } else {
    const t = (cabEnd - u) / Math.max(0.05, cabEnd);
    upperY = isPickup
      ? lerp(g.rear_deck_height * 0.95, g.rear_deck_height * 0.92, t)
      : lerp(g.rear_deck_height, g.rear_deck_height * (isBoxy ? 0.96 : 0.91), smoothstep(t));
  }

  // Front torpedo / supercar raised front fender crowns running into headlights!
  const frontFenderZone = u > 0.65 && u < 0.985
    ? Math.sin(clamp((u - 0.65) / 0.335, 0, 1) * Math.PI)
    : 0;
  // Center hood dip vs raised V8/I6 power dome
  const hoodZone = u > cabStart + 0.03 && u < 0.96
    ? Math.sin(clamp((u - cabStart - 0.03) / Math.max(0.1, 0.93 - cabStart), 0, 1) * Math.PI)
    : 0;

  const dzF = Math.abs(z - zFront);
  const dzR = Math.abs(z - zRear);
  const clearanceArc = (dz) => {
    if (dna.archStyle === 'trapezoid' && dz < archR) {
      const trap = Math.min(1, (1 - dz / archR) * 1.45);
      return wheelR + archR * trap * 0.92 + 0.04;
    }
    return dz < archR ? wheelR + Math.sqrt(Math.max(0, archR * archR - dz * dz)) + 0.042 : 0;
  };
  const minArchClearanceY = Math.max(clearanceArc(dzF), clearanceArc(dzR));

  const rearHaunchBoost = (u < 0.34 && !isBoxy && !isCyber && !isPickup)
    ? Math.sin(clamp(u / 0.34, 0, 1) * Math.PI) * (dna.rearHaunch * 0.35)
    : 0;

  const fenderTopY = Math.max(
    upperY + frontFenderZone * dna.fenderCrown + rearHaunchBoost,
    minArchClearanceY
  );
  const centerHoodY = upperY + hoodZone * dna.hoodCenterDip;

  // 4. Lower Rocker, Front Chin Rake, and Rear Diffuser Up-Sweep
  let bottomY = ride;
  if (u > 0.91) bottomY = ride + smoothstep((u - 0.91) / 0.09) * (isBoxy ? 0.08 : 0.042);
  else if (u < 0.13) bottomY = ride + smoothstep((0.13 - u) / 0.13) * (isBoxy ? 0.11 : 0.095);

  // 5. Cabin Canopy / Greenhouse Envelope
  let roofY = upperY;
  let hasCabin = false;
  let roofHalfW = halfW * g.cabin_width_ratio;

  if (isCyber) {
    const apexU = 0.50;
    if (u <= 0.92 && u >= 0.04) {
      hasCabin = true;
      roofY = u >= apexU
        ? lerp(H, g.hood_height, (u - apexU) / (0.92 - apexU))
        : lerp(g.rear_deck_height, H, (u - 0.04) / (apexU - 0.04));
      roofHalfW = halfW * 0.85;
    }
  } else if (g.roof_type !== 'roadster') {
    const windSlope = isBoxy ? 0.065 : isMidArch ? 0.16 : 0.13;
    const windEnd = cabStart - windSlope;
    const isHatchLike = g.roof_type === 'hatch' || g.roof_type === 'suv_box' || g.roof_type === 'wagon';
    const isContinuousFastback =
      g.roof_type === 'fastback' || dna.archetype === 'porsche_911' || g.body_style === 'porsche_gt';

    const glassStartU = cabStart + 0.015;
    const glassEndU = isContinuousFastback
      ? Math.max(0.05, cabEnd - 0.07)
      : Math.max(0.04, cabEnd - (isHatchLike ? 0.03 : 0.02));
    const rearGlassStart = cabEnd + (isHatchLike ? 0.04 : isContinuousFastback ? 0.15 : 0.10);

    if (u <= glassStartU && u >= glassEndU) {
      hasCabin = true;
      if (u > windEnd) {
        const t = (glassStartU - u) / Math.max(0.04, glassStartU - windEnd);
        roofY = lerp(upperY, H, isBoxy ? t : smoothstep(t));
        roofHalfW = lerp(halfW * 0.87 * widthScale, halfW * g.cabin_width_ratio, smoothstep(t));
      } else if (u >= rearGlassStart) {
        const midT = (u - rearGlassStart) / Math.max(0.05, windEnd - rearGlassStart);
        const crown = isBoxy ? 0.012 : Math.sin(midT * Math.PI) * 0.026;
        roofY = H + crown;
        roofHalfW = halfW * g.cabin_width_ratio;
      } else {
        const t = (rearGlassStart - u) / Math.max(0.04, rearGlassStart - glassEndU);
        const dropTarget = isHatchLike ? lerp(H, upperY, 0.42) : upperY;
        roofY = lerp(H, dropTarget, isBoxy ? t : smoothstep(t));
        roofHalfW = lerp(halfW * g.cabin_width_ratio, halfW * 0.83 * widthScale, smoothstep(t));
      }
    }
  }

  return {
    u,
    z,
    halfW: halfW * widthScale,
    flaredHalfW: halfW * (widthScale + archFlare),
    upperY,
    fenderTopY,
    centerHoodY,
    bottomY,
    roofY,
    roofHalfW,
    hasCabin,
  };
}

/**
 * Evaluates nose surface position + tangent pitch & yaw at lateral fraction `xFrac` (-1..1) and vertical `yFrac` (0..1).
 * Guarantees headlights, grilles, and badges sit flush with zero gaps or protruding slabs.
 */
function sampleFrontSurface(xFrac, yFrac, g, dna) {
  const noseP = evaluateCarProfile(0.988, g, dna);
  const backP = evaluateCarProfile(0.925, g, dna);
  const spanHalfW = noseP.halfW * 0.90;
  const x = xFrac * spanHalfW;
  const curveBack = Math.pow(Math.abs(xFrac), 1.8) * (dna.archetype === 'cyber_origami' ? 0.04 : 0.14);
  const topSlopeBack = (1 - dna.noseDrop) * yFrac * 0.08;
  const z = noseP.z - curveBack - topSlopeBack;
  const y = lerp(noseP.bottomY + 0.02, noseP.upperY + dna.fenderCrown * Math.abs(xFrac) * 0.45, yFrac);
  const pitch = Math.atan2(noseP.upperY - backP.upperY, backP.z - noseP.z) * 0.55;
  const yaw = -Math.sign(xFrac || 1) * Math.pow(Math.abs(xFrac), 1.2) * (dna.archetype === 'suv_utility' ? 0.08 : 0.34);
  return { x, y, z, pitch, yaw };
}

function sampleRearSurface(xFrac, yFrac, g, dna) {
  const tailP = evaluateCarProfile(0.012, g, dna);
  const fwdP = evaluateCarProfile(0.085, g, dna);
  const spanHalfW = tailP.halfW * 0.90;
  const x = xFrac * spanHalfW;
  const curveFwd = Math.pow(Math.abs(xFrac), 1.8) * (dna.archetype === 'suv_utility' ? 0.02 : 0.09);
  const z = tailP.z + curveFwd;
  const y = lerp(tailP.bottomY + 0.04, tailP.upperY, yFrac);
  const pitch = Math.atan2(fwdP.upperY - tailP.upperY, fwdP.z - tailP.z) * 0.35;
  const yaw = Math.sign(xFrac || 1) * Math.pow(Math.abs(xFrac), 1.2) * (dna.archetype === 'suv_utility' ? 0.05 : 0.24);
  return { x, y, z, pitch, yaw };
}

function createBucketSeatMesh(interiorMat, carbonMat, harnessMat) {
  const grp = new THREE.Group();
  const profile = new THREE.Shape();
  profile.moveTo(0.22, -0.02);
  profile.quadraticCurveTo(0.02, -0.04, -0.14, 0.0);
  profile.quadraticCurveTo(-0.22, 0.08, -0.25, 0.34);
  profile.quadraticCurveTo(-0.28, 0.54, -0.24, 0.66);
  profile.lineTo(-0.17, 0.66);
  profile.quadraticCurveTo(-0.19, 0.46, -0.15, 0.24);
  profile.quadraticCurveTo(-0.12, 0.09, 0.02, 0.06);
  profile.lineTo(0.22, 0.05);
  profile.closePath();

  const shellGeo = new THREE.ExtrudeGeometry(profile, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.018,
    bevelSegments: 2,
  });
  shellGeo.translate(0, 0, -0.17);
  shellGeo.rotateY(-Math.PI / 2);
  grp.add(new THREE.Mesh(shellGeo, interiorMat));

  const backPlate = new THREE.Mesh(createBevelBoxGeo(0.28, 0.46, 0.028, 0.01), carbonMat);
  backPlate.position.set(0, 0.34, -0.225);
  backPlate.rotation.x = -0.18;
  grp.add(backPlate);

  for (const sx of [-0.17, 0.17]) {
    const thigh = new THREE.Mesh(createBevelBoxGeo(0.06, 0.10, 0.36, 0.016), interiorMat);
    thigh.position.set(sx, 0.04, 0.04);
    thigh.rotation.z = sx > 0 ? -0.22 : 0.22;
    grp.add(thigh);

    const shoulder = new THREE.Mesh(createBevelBoxGeo(0.062, 0.36, 0.11, 0.016), interiorMat);
    shoulder.position.set(sx, 0.34, -0.14);
    shoulder.rotation.x = -0.18;
    shoulder.rotation.z = sx > 0 ? -0.18 : 0.18;
    grp.add(shoulder);
  }

  for (const hx of [-0.065, 0.065]) {
    const strap = new THREE.Mesh(createBevelBoxGeo(0.034, 0.33, 0.014, 0.004), harnessMat);
    strap.position.set(hx, 0.34, -0.135);
    strap.rotation.x = -0.18;
    grp.add(strap);
  }
  return grp;
}

function createAeroMirror(side, paintMat, carbonMat, chromeMat, trimMat, dna) {
  const grp = new THREE.Group();
  const isClassic = dna.mirrorStyle === 'fender_classic';
  const isSuv = dna.mirrorStyle === 'suv_square';

  if (isClassic) {
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.014, 0.055, 10), chromeMat);
    stalk.position.set(0, 0.025, 0);
    stalk.rotation.z = -side * 0.22;
    grp.add(stalk);
    const bullet = new THREE.Mesh(new THREE.SphereGeometry(0.044, 16, 12), chromeMat);
    bullet.scale.set(0.95, 0.90, 1.55);
    bullet.position.set(side * 0.012, 0.055, -0.01);
    grp.add(bullet);
    return grp;
  }

  const stalk = new THREE.Mesh(createBevelBoxGeo(0.11, 0.020, 0.036, 0.006), trimMat);
  stalk.position.set(side * 0.05, 0.008, 0);
  stalk.rotation.z = side * 0.24;
  stalk.rotation.y = -side * 0.20;
  grp.add(stalk);

  if (isSuv) {
    const box = new THREE.Mesh(createBevelBoxGeo(0.145, 0.11, 0.075, 0.018), trimMat);
    box.position.set(side * 0.115, 0.03, 0);
    grp.add(box);
  } else {
    const shellShape = new THREE.Shape();
    shellShape.moveTo(-0.072, -0.032);
    shellShape.quadraticCurveTo(0.0, -0.046, 0.072, -0.018);
    shellShape.quadraticCurveTo(0.088, 0.024, 0.036, 0.040);
    shellShape.quadraticCurveTo(-0.040, 0.044, -0.072, 0.022);
    shellShape.closePath();

    const shellGeo = new THREE.ExtrudeGeometry(shellShape, {
      depth: 0.068,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    shellGeo.translate(0, 0, -0.034);
    const housingMat = dna.signatures.includes('huayra_leaf_mirrors') ? carbonMat : paintMat;
    const shell = new THREE.Mesh(shellGeo, housingMat);
    shell.position.set(side * 0.105, 0.028, 0);
    shell.rotation.y = side * 0.16;
    grp.add(shell);

    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.10, 0.052), chromeMat);
    face.rotation.y = Math.PI + side * 0.16;
    face.position.set(side * 0.105, 0.028, -0.048);
    grp.add(face);
  }
  return grp;
}

/**
 * Builds an ultra-realistic sculpted 3D automobile using unified C1/C2 parametric
 * lofted bodywork, rolled fender arches, flush aerodynamic glasshouse (no endcaps),
 * car-specific signature aerodynamics, and complete exploded-view mechanical internals.
 */
export function buildCarModel(car, overrides = {}) {
  const g = car.geometry;
  const dna = getCarDesignDNA(car);
  const tex = getAutomotiveTextures();
  const root = new THREE.Group();
  root.name = `car-${car.id}`;

  const colorHex = overrides.color || car.default_color;
  const finish = overrides.finish || car.paint_finish || 'metallic';
  const isCyber = dna.archetype === 'cyber_origami';
  const isClassic = dna.chromeBumpers || g.body_style === 'classic_gt' || g.body_style === 'classic_roadster';
  const isBoxy = dna.archetype === 'suv_utility' || dna.archetype === 'pickup_truck';
  const isPickup = dna.archetype === 'pickup_truck';

  const paintMat = new THREE.MeshPhysicalMaterial({
    flatShading: isCyber,
    side: THREE.DoubleSide,
  });
  applyPaintFinish(paintMat, colorHex, finish);

  const paintRightMat = paintMat.clone();
  const secondaryPaintMat = new THREE.MeshPhysicalMaterial({
    flatShading: isCyber,
    side: THREE.DoubleSide,
  });
  if (g.two_tone_rear) {
    applyPaintFinish(secondaryPaintMat, g.two_tone_rear, 'metallic');
  } else if (g.two_tone_skirt) {
    applyPaintFinish(secondaryPaintMat, g.two_tone_skirt, 'solid');
  } else if (g.roof_type === 'black_canopy') {
    applyPaintFinish(secondaryPaintMat, '#101319', 'solid');
  } else {
    applyPaintFinish(secondaryPaintMat, '#181c24', 'matte');
  }

  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x13161e,
    roughness: 0.42,
    metalness: 0.34,
  });

  const grilleMeshMat = new THREE.MeshStandardMaterial({
    color: 0x1e2430,
    map: tex.grilleMap,
    bumpMap: tex.grilleBump,
    bumpScale: 0.018,
    roughness: 0.40,
    metalness: 0.60,
  });

  const carbonMat = new THREE.MeshPhysicalMaterial({
    color: 0x1b2029,
    map: tex.carbonMap,
    bumpMap: tex.carbonBump,
    bumpScale: 0.005,
    roughness: 0.18,
    metalness: 0.44,
    clearcoat: 0.96,
    clearcoatRoughness: 0.06,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.08,
    metalness: 0.96,
  });

  const goldBronzeMat = new THREE.MeshStandardMaterial({
    color: 0xc9a252,
    roughness: 0.24,
    metalness: 0.88,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1322,
    roughness: 0.025,
    metalness: 0.10,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    transparent: true,
    opacity: 0.38,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const lensGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    roughness: 0.03,
    metalness: 0.12,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });

  const clearEngineGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    roughness: 0.03,
    metalness: 0.08,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const interiorMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(car.interior_color || '#22242a'),
    bumpMap: tex.leatherBump,
    bumpScale: 0.004,
    roughness: 0.62,
    metalness: 0.08,
  });

  const dashMat = new THREE.MeshStandardMaterial({
    color: 0x151820,
    roughness: 0.56,
    metalness: 0.18,
  });

  const caliperMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(car.caliper_color || '#dc2626'),
    roughness: 0.20,
    metalness: 0.64,
  });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xe0f2fe,
    emissiveIntensity: 0.95,
    roughness: 0.06,
    metalness: 0.22,
  });

  const drlMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: dna.signatures.includes('m5_gold_halos') ? 0xfbbf24 : 0xf0f9ff,
    emissiveIntensity: 1.65,
    roughness: 0.08,
  });

  const taillightMat = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    emissive: 0xef4444,
    emissiveIntensity: 1.50,
    roughness: 0.12,
    metalness: 0.22,
  });

  const amberMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.85,
    roughness: 0.16,
  });

  const bodyMaterials = [paintMat, paintRightMat];
  const shellMaterials = [paintMat, paintRightMat];
  if (g.two_tone_rear || g.two_tone_skirt || g.roof_type === 'black_canopy') {
    shellMaterials.push(secondaryPaintMat);
  }
  const wireframeTargets = [];
  const doors = [];
  const popups = [];
  const spinGroups = [];
  const frontSteerGroups = [];
  const headlightLights = [];
  const rightCutawayMeshes = [];
  const explodeTargets = [];

  const L = g.length;
  const W = g.width;
  const H = g.height;
  const halfW = W / 2;
  const zMax = L / 2;
  const zMin = -L / 2;
  const zFront = zMax - g.front_overhang;
  const zRear = zMin + g.rear_overhang;
  const wheelR = g.wheel_radius;
  const wheelW = g.wheel_width;
  const archR = wheelR * (isBoxy ? 1.24 : 1.18);
  const ride = g.ground_clearance;

  const doorRearZ = zRear + archR + 0.025;
  const doorFrontZ = zFront - archR - 0.025;
  const hasSeparateDoors = doorFrontZ - doorRearZ > 0.42 && !isPickup;
  const rockerTopY = ride + 0.12;

  const zCabFront = zMin + g.cabin_start * L;
  const zCabRear = zMin + g.cabin_end * L;
  const hoodFrontZ = zMax - 0.14;
  const hoodRearZ = zCabFront + 0.02;
  const deckFrontZ = zCabRear - 0.02;
  const deckRearZ = zMin + 0.11;

  const registerMesh = (mesh, isWireframeable = true) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (isWireframeable) wireframeTargets.push(mesh);
    return mesh;
  };

  const registerExplode = (obj, offsetVec) => {
    obj.userData.basePos = obj.position.clone();
    obj.userData.explodeOffset = offsetVec;
    explodeTargets.push(obj);
    return obj;
  };

  // Build live kinematic Autopsy internals
  const autopsy = buildAutopsyInternals(car, g);
  const pt = autopsy.powertrain;
  root.add(autopsy.group);

  // ------------------------------------------------------------------
  // 1. CONTACT SHADOW & CARBON/ALLOY STRUCTURAL FLOORPAN
  // ------------------------------------------------------------------
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(W * 1.56, L * 1.30),
    new THREE.MeshBasicMaterial({
      map: CONTACT_SHADOW_TEX,
      transparent: true,
      depthWrite: false,
      opacity: 0.92,
    })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.004;
  root.add(shadowPlane);

  const chassisUnderbody = registerMesh(
    new THREE.Mesh(createBevelBoxGeo(W * 0.64, 0.026, L * 0.84, 0.008), trimMat),
    false
  );
  chassisUnderbody.position.set(0, ride + 0.015, 0);
  root.add(chassisUnderbody);

  // ------------------------------------------------------------------
  // 2. UNIFIED C1/C2 SCULPTED BODY PANELS & INTEGRATED WHEEL ARCHES
  // ------------------------------------------------------------------
  function getInnerDeckHalfW(z, p) {
    if (z >= deckFrontZ && z <= hoodRearZ) {
      return p.halfW * 0.85;
    }
    if (isPickup && z < deckFrontZ) {
      return p.halfW * 0.84;
    }
    return p.halfW * (dna.archetype === 'porsche_911' ? 0.50 : 0.56);
  }

  function buildUnifiedSideSurface(zA, zB, side, hasFrontArch, hasRearArch, mat, isDoorPiece = false) {
    const zSamples = [];
    const pushLin = (za, zb, n) => {
      for (let i = 0; i <= n; i++) {
        zSamples.push({ z: lerp(za, zb, i / n), yArch: null, inArch: false });
      }
    };

    const sampleArchZ = (ax) => {
      for (let k = 0; k <= 20; k++) {
        const th = Math.PI * (1 - k / 20);
        const zz = ax - archR * Math.cos(th);
        let yy;
        if (dna.archStyle === 'trapezoid') {
          const d = Math.abs(zz - ax) / archR;
          yy = wheelR + archR * Math.min(1, (1 - d) * 1.45) * 0.92;
        } else {
          yy = wheelR + archR * Math.sin(th);
        }
        zSamples.push({ z: zz, yArch: yy, inArch: true });
      }
    };

    let cursor = zA;
    if (hasRearArch && zA < zRear - archR - 0.01 && zB > zRear + archR + 0.01) {
      pushLin(cursor, zRear - archR - 0.004, 8);
      sampleArchZ(zRear);
      cursor = zRear + archR + 0.004;
    }
    if (hasFrontArch && cursor < zFront - archR - 0.01 && zB > zFront + archR + 0.01) {
      pushLin(cursor, zFront - archR - 0.004, 8);
      sampleArchZ(zFront);
      cursor = zFront + archR + 0.004;
    }
    pushLin(cursor, zB, 8);

    const rows = [];
    for (const smp of zSamples) {
      const z = smp.z;
      const u = clamp((z - zMin) / L, 0, 1);
      const p = evaluateCarProfile(u, g, dna);
      const yLow = isDoorPiece
        ? rockerTopY + 0.006
        : smp.yArch !== null
          ? Math.min(smp.yArch, p.fenderTopY - 0.036)
          : p.bottomY;
      const topY = isDoorPiece ? p.upperY : p.fenderTopY;
      const wOut = p.flaredHalfW;
      const innerX = getInnerDeckHalfW(z, p);

      // Sleek surface crease shaping controlled by DNA beltSharpness & waistPinch
      const sharp = dna.beltSharpness;
      const creaseGain = isDoorPiece ? lerp(0.014, 0.004, sharp) : lerp(0.018, 0.006, sharp);
      const lowerReturn = smp.inArch
        ? Math.max(0.24, wOut - wheelW * 0.94)
        : isDoorPiece
          ? wOut * 0.89
          : wOut * 0.84;

      const lipFlare = smp.inArch ? 0.016 : 0;
      const waistIndent = (isDoorPiece && dna.waistPinch > 0.045)
        ? Math.sin(clamp((z - doorRearZ) / Math.max(0.1, doorFrontZ - doorRearZ), 0, 1) * Math.PI) * 0.024
        : 0;

      rows.push([
        [side * lowerReturn, yLow, z],
        [side * (wOut * 0.985 + lipFlare), yLow + 0.008, z],
        [side * (wOut * 0.998 + lipFlare * 0.6), lerp(yLow, topY, 0.22), z],
        [side * (wOut * (1.016 + creaseGain) - waistIndent), lerp(yLow, topY, 0.50), z],
        [side * (wOut * (1.012 + creaseGain * 0.5)), lerp(yLow, topY, 0.78), z],
        [side * (wOut * 0.935), topY + 0.006, z],
        [side * lerp(wOut * 0.935, innerX, 0.52), lerp(topY + 0.006, p.upperY + 0.018, 0.68), z],
        [side * innerX, p.upperY + 0.018, z],
      ]);
    }

    if (side < 0) {
      for (const r of rows) r.reverse();
    }
    const geo = createSurfacePatchGeometry(rows, true);
    return registerMesh(new THREE.Mesh(geo, mat));
  }

  for (const side of [-1, 1]) {
    const sidePaint = side > 0 ? paintRightMat : paintMat;
    const rearMat = g.two_tone_rear ? secondaryPaintMat : sidePaint;
    const flankGroup = new THREE.Group();

    if (hasSeparateDoors) {
      const frontFender = buildUnifiedSideSurface(doorFrontZ + 0.003, hoodFrontZ, side, true, false, sidePaint, false);
      flankGroup.add(frontFender);

      const rearFender = buildUnifiedSideSurface(deckRearZ, doorRearZ - 0.003, side, false, true, rearMat, false);
      flankGroup.add(rearFender);

      // Flush sculpted side sill + aerodynamic splitter skirt
      const sillLen = doorFrontZ - doorRearZ + 0.02;
      const sillZ = (doorFrontZ + doorRearZ) / 2;
      const midP = evaluateCarProfile((sillZ - zMin) / L, g, dna);
      const sill = registerMesh(
        new THREE.Mesh(createBevelBoxGeo(0.095, 0.088, sillLen, 0.018), sidePaint)
      );
      sill.position.set(side * (midP.halfW - 0.052), ride + 0.062, sillZ);
      flankGroup.add(sill);

      const skirtMat = g.two_tone_skirt ? secondaryPaintMat : isClassic ? sidePaint : carbonMat;
      const skirt = registerMesh(
        new THREE.Mesh(createBevelBoxGeo(0.115, 0.026, sillLen + 0.04, 0.008), skirtMat),
        false
      );
      skirt.position.set(side * (midP.halfW - 0.032), ride + 0.022, sillZ);
      flankGroup.add(skirt);

      // Door assembly with inner upholstery, armrest & swept aero mirror
      const doorType = g.door_type || 'standard';
      const doorPivot = new THREE.Group();
      const hingeX = doorType === 'gullwing'
        ? side * (halfW * g.cabin_width_ratio * 0.84)
        : side * (midP.halfW - 0.042);
      const hingeY = doorType === 'gullwing'
        ? H - 0.04
        : evaluateCarProfile((doorFrontZ - zMin) / L, g, dna).upperY * 0.78;
      const hingeZ = doorType === 'gullwing' ? sillZ : doorFrontZ;
      doorPivot.position.set(hingeX, hingeY, hingeZ);

      const doorSkin = buildUnifiedSideSurface(doorRearZ + 0.004, doorFrontZ - 0.004, side, false, false, sidePaint, true);
      doorSkin.position.set(-hingeX, -hingeY, -hingeZ);
      doorPivot.add(doorSkin);

      const doorMidBelt = evaluateCarProfile((sillZ - zMin) / L, g, dna).upperY;
      const innerCard = new THREE.Mesh(
        createBevelBoxGeo(0.030, Math.max(0.20, doorMidBelt - rockerTopY - 0.05), doorFrontZ - doorRearZ - 0.09, 0.01),
        interiorMat
      );
      innerCard.position.set(side * (midP.halfW * 0.87) - hingeX, (doorMidBelt + rockerTopY) / 2 - hingeY, sillZ - hingeZ);
      doorPivot.add(innerCard);

      const armrest = new THREE.Mesh(createBevelBoxGeo(0.048, 0.038, (doorFrontZ - doorRearZ) * 0.44, 0.01), dashMat);
      armrest.position.set(side * (midP.halfW * 0.84) - hingeX, (doorMidBelt + rockerTopY) / 2 - 0.02 - hingeY, sillZ - hingeZ);
      doorPivot.add(armrest);

      if (doorType === 'scissor' || doorType === 'gullwing') {
        const winH = Math.max(0.16, (H - doorMidBelt) * 0.72);
        const winGlass = new THREE.Mesh(
          createBevelBoxGeo(0.014, winH, (doorFrontZ - doorRearZ) * 0.66, 0.004),
          glassMat
        );
        winGlass.position.set(
          side * (midP.halfW * lerp(0.87, g.cabin_width_ratio, 0.45)) - hingeX,
          doorMidBelt + winH * 0.46 - hingeY,
          sillZ - hingeZ
        );
        winGlass.rotation.z = side * 0.34;
        doorPivot.add(winGlass);
      }

      const handleZ = lerp(doorRearZ, doorFrontZ, 0.24);
      const handleP = evaluateCarProfile((handleZ - zMin) / L, g, dna);
      const handle = registerMesh(
        new THREE.Mesh(createBevelBoxGeo(0.022, 0.018, 0.135, 0.006), isClassic ? chromeMat : trimMat),
        false
      );
      handle.position.set(side * (handleP.halfW + 0.006) - hingeX, handleP.upperY - 0.095 - hingeY, handleZ - hingeZ);
      doorPivot.add(handle);

      // Flush mirror mounting (classic fender-mounted vs modern aero A-pillar sail)
      const mirrorZ = dna.mirrorStyle === 'fender_classic' ? zFront + 0.14 : doorFrontZ - 0.10;
      const mirrorP = evaluateCarProfile((mirrorZ - zMin) / L, g, dna);
      const mirror = createAeroMirror(side, sidePaint, isCyber ? trimMat : carbonMat, chromeMat, trimMat, dna);
      if (dna.mirrorStyle === 'fender_classic') {
        mirror.position.set(side * (mirrorP.halfW * 0.82), mirrorP.fenderTopY + 0.018, mirrorZ);
        flankGroup.add(mirror);
      } else {
        mirror.position.set(side * (mirrorP.halfW * 0.94) - hingeX, mirrorP.upperY + 0.036 - hingeY, mirrorZ - hingeZ);
        doorPivot.add(mirror);
      }

      // Signature Sculptural Flank Architecture!
      if (dna.signatures.includes('bugatti_c_line')) {
        const cCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * (midP.halfW * 0.94), handleP.upperY - 0.02, doorRearZ + 0.02),
          new THREE.Vector3(side * (midP.halfW * 1.035), (handleP.upperY + rockerTopY) * 0.56, doorRearZ - 0.08),
          new THREE.Vector3(side * (midP.halfW * 1.03), rockerTopY + 0.04, doorRearZ + 0.12),
          new THREE.Vector3(side * (midP.halfW * 0.96), rockerTopY + 0.02, doorFrontZ - 0.10),
        ]);
        const cTube = registerMesh(new THREE.Mesh(new THREE.TubeGeometry(cCurve, 26, 0.022, 10, false), chromeMat), false);
        flankGroup.add(cTube);
      } else if (dna.signatures.includes('r8_sideblade')) {
        const blade = registerMesh(
          new THREE.Mesh(createBevelBoxGeo(0.036, (handleP.upperY - rockerTopY) * 0.86, 0.24, 0.012), carbonMat),
          false
        );
        blade.position.set(side * (midP.halfW + 0.008), (handleP.upperY + rockerTopY) / 2, doorRearZ + 0.05);
        flankGroup.add(blade);
      } else if (dna.signatures.includes('f40_rubstrip')) {
        const strip = new THREE.Mesh(createBevelBoxGeo(0.022, 0.018, L * 0.72, 0.004), trimMat);
        strip.position.set(side * (midP.halfW + 0.006), handleP.upperY - 0.20, 0);
        flankGroup.add(strip);
      } else if (g.intake_style === 'c_blade' || g.intake_style === 'sideblade' || dna.signatures.includes('lambo_hex_intakes')) {
        const pod = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.042, 0.24, 0.36, 0.012), trimMat), false);
        pod.position.set(side * (midP.halfW + 0.005), handleP.upperY - 0.18, doorRearZ + 0.06);
        flankGroup.add(pod);
        const slat = new THREE.Mesh(createBevelBoxGeo(0.048, 0.016, 0.32, 0.004), sidePaint);
        slat.position.set(side * (midP.halfW + 0.006), handleP.upperY - 0.18, doorRearZ + 0.06);
        flankGroup.add(slat);
      } else if (g.intake_style === 'side_gills' || dna.signatures.includes('ferrari_250_nostrils')) {
        for (let k = 0; k < 2; k++) {
          const gill = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.018, 0.016, 0.16, 0.004), chromeMat), false);
          const gP = evaluateCarProfile((zFront - archR - 0.12 - zMin) / L, g, dna);
          gill.position.set(side * (gP.flaredHalfW + 0.004), gP.upperY - 0.12 - k * 0.036, zFront - archR - 0.12);
          flankGroup.add(gill);
        }
      }

      if (dna.signatures.includes('mercedes_300sl_eyebrows')) {
        for (const az of [zFront, zRear]) {
          const ap = evaluateCarProfile((az - zMin) / L, g, dna);
          const brow = registerMesh(new THREE.Mesh(new THREE.TorusGeometry(archR * 1.04, 0.016, 8, 16, Math.PI * 0.65), sidePaint), false);
          brow.rotation.y = Math.PI / 2;
          brow.rotation.z = Math.PI * 0.18;
          brow.position.set(side * (ap.flaredHalfW + 0.006), wheelR + 0.015, az);
          flankGroup.add(brow);
        }
      }

      if (dna.signatures.includes('g63_fender_blinkers')) {
        const fp = evaluateCarProfile((zMax - 0.40 - zMin) / L, g, dna);
        const pod = new THREE.Mesh(createBevelBoxGeo(0.055, 0.032, 0.085, 0.008), trimMat);
        pod.position.set(side * (fp.halfW * 0.80), fp.fenderTopY + 0.025, zMax - 0.40);
        flankGroup.add(pod);
        const lens = new THREE.Mesh(createBevelBoxGeo(0.044, 0.024, 0.035, 0.005), amberMat);
        lens.position.set(side * (fp.halfW * 0.80), fp.fenderTopY + 0.028, zMax - 0.36);
        flankGroup.add(lens);
      }

      if (dna.signatures.includes('suv_running_boards')) {
        const board = new THREE.Mesh(createBevelBoxGeo(0.11, 0.028, sillLen + 0.06, 0.008), chromeMat);
        board.position.set(side * (midP.halfW + 0.045), ride + 0.04, sillZ);
        flankGroup.add(board);
      }

      flankGroup.add(doorPivot);
      doors.push({ pivot: doorPivot, side, type: doorType });
    } else {
      const fullFlank = buildUnifiedSideSurface(deckRearZ, hoodFrontZ, side, true, true, sidePaint, false);
      flankGroup.add(fullFlank);
    }

    // Closed recessed wheelhouse inner drums (zero hollow sky see-through!)
    const linerMat = new THREE.MeshStandardMaterial({
      color: 0x0a0c12,
      roughness: 0.94,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    for (const axleZ of [zFront, zRear]) {
      const uAxle = clamp((axleZ - zMin) / L, 0, 1);
      const ap = evaluateCarProfile(uAxle, g, dna);
      const linerGeo = new THREE.CylinderGeometry(archR * 0.97, archR * 0.97, wheelW * 1.25, 24, 1, false, 0, Math.PI);
      const liner = new THREE.Mesh(linerGeo, linerMat);
      liner.rotation.z = Math.PI / 2;
      liner.position.set(side * (ap.flaredHalfW - wheelW * 0.58), wheelR, axleZ);
      flankGroup.add(liner);

      const backPlate = new THREE.Mesh(new THREE.CircleGeometry(archR * 0.96, 20, 0, Math.PI), linerMat);
      backPlate.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      backPlate.position.set(side * (ap.flaredHalfW - wheelW * 1.18), wheelR, axleZ);
      flankGroup.add(backPlate);

      if (isBoxy || dna.signatures.includes('raptor_wide_flares')) {
        // Matte black rugged fender cladding lip on utility SUVs / Raptor
        const fShape = new THREE.Shape();
        fShape.absarc(0, 0, archR + 0.046, 0, Math.PI, false);
        fShape.absarc(0, 0, archR - 0.005, Math.PI, 0, true);
        fShape.closePath();
        const fGeo = new THREE.ExtrudeGeometry(fShape, { depth: 0.032, bevelEnabled: false, curveSegments: 22 });
        const cladding = new THREE.Mesh(fGeo, trimMat);
        cladding.rotation.y = -Math.PI / 2;
        cladding.position.set(side > 0 ? ap.flaredHalfW + 0.022 : -ap.flaredHalfW + 0.010, wheelR, axleZ);
        flankGroup.add(cladding);
      }
    }

    root.add(flankGroup);
    if (side > 0) {
      rightCutawayMeshes.push(flankGroup);
      registerExplode(flankGroup, new THREE.Vector3(0.58, 0.12, 0));
    } else {
      registerExplode(flankGroup, new THREE.Vector3(-0.58, 0.12, 0));
    }
  }

  // ------------------------------------------------------------------
  // 3. FLUSH WATER-TIGHT SCULPTED HOOD & ENGINE DECKLID
  // ------------------------------------------------------------------
  function buildCenterTopPanel(zA, zB, isFrontHood, mat, deckStyle = 'closed') {
    const grp = new THREE.Group();
    const steps = 20;
    const rows = [];
    for (let i = 0; i <= steps; i++) {
      const z = lerp(zA, zB, i / steps);
      const u = clamp((z - zMin) / L, 0, 1);
      const p = evaluateCarProfile(u, g, dna);
      const hw = getInnerDeckHalfW(z, p);
      const yEdge = p.upperY + 0.018;
      const yMid = isFrontHood ? p.centerHoodY + 0.022 : yEdge + (isClassic ? 0.028 : 0.018);
      rows.push([
        [-hw, yEdge, z],
        [-hw * 0.50, lerp(yEdge, yMid, 0.72), z],
        [0, yMid, z],
        [hw * 0.50, lerp(yEdge, yMid, 0.72), z],
        [hw, yEdge, z],
      ]);
    }

    if (deckStyle === 'glass_v12' || deckStyle === 'louvered_slats') {
      const glassRows = rows.map((r) => [
        [r[0][0] * 0.62, r[0][1] + 0.008, r[0][2]],
        [0, r[2][1] + 0.006, r[2][2]],
        [r[4][0] * 0.62, r[4][1] + 0.008, r[4][2]],
      ]);
      grp.add(new THREE.Mesh(createSurfacePatchGeometry(glassRows, true), clearEngineGlassMat));

      const slatCount = deckStyle === 'louvered_slats' ? 7 : 4;
      for (let lv = 1; lv < slatCount; lv++) {
        const lz = lerp(zA, zB, lv / slatCount);
        const lu = clamp((lz - zMin) / L, 0, 1);
        const lp = evaluateCarProfile(lu, g, dna);
        const slat = registerMesh(
          new THREE.Mesh(
            createBevelBoxGeo(getInnerDeckHalfW(lz, lp) * 1.15, 0.012, 0.030, 0.004),
            deckStyle === 'louvered_slats' ? trimMat : carbonMat
          ),
          false
        );
        slat.position.set(0, lp.upperY + 0.032, lz);
        slat.rotation.x = 0.24;
        grp.add(slat);
      }

      for (const sx of [-1, 1]) {
        const sideRows = rows.map((r) =>
          sx > 0
            ? [[r[4][0] * 0.64, r[4][1] + 0.004, r[4][2]], r[4]]
            : [r[0], [r[0][0] * 0.64, r[0][1] + 0.004, r[0][2]]]
        );
        grp.add(registerMesh(new THREE.Mesh(createSurfacePatchGeometry(sideRows, true), mat)));
      }
    } else {
      grp.add(registerMesh(new THREE.Mesh(createSurfacePatchGeometry(rows, true), mat)));
    }

    if (dna.signatures.includes('countach_qv_hump') && !isFrontHood) {
      const midZ = (zA + zB) / 2;
      const mp = evaluateCarProfile((midZ - zMin) / L, g, dna);
      const qvHump = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.46, 0.075, Math.abs(zB - zA) * 0.70, 0.020), mat), false);
      qvHump.position.set(0, mp.upperY + 0.045, midZ);
      grp.add(qvHump);
    }

    if (isFrontHood) {
      if (dna.signatures.includes('mustang_shotgun_scoop') || dna.signatures.includes('transam_shaker_scoop')) {
        const scoopZ = zFront - 0.16;
        const scoopY = evaluateCarProfile((scoopZ - zMin) / L, g, dna).centerHoodY + 0.055;
        const isShaker = dna.signatures.includes('transam_shaker_scoop');
        const scoop = registerMesh(
          new THREE.Mesh(createBevelBoxGeo(isShaker ? 0.34 : 0.42, 0.075, 0.40, 0.018), trimMat),
          false
        );
        scoop.position.set(0, scoopY, scoopZ);
        grp.add(scoop);
        const hole = new THREE.Mesh(createBevelBoxGeo(isShaker ? 0.28 : 0.36, 0.045, 0.03, 0.005), grilleMeshMat);
        hole.position.set(0, scoopY + 0.004, scoopZ + (isShaker ? -0.195 : 0.195));
        grp.add(hole);
      } else if (g.intake_style === 'hood_vents' || dna.signatures.includes('viper_hood_gills')) {
        const ventZ = zFront + 0.02;
        const ventY = evaluateCarProfile((ventZ - zMin) / L, g, dna).upperY + 0.024;
        for (const vx of [-0.24, 0.24]) {
          const vent = new THREE.Mesh(createBevelBoxGeo(0.19, 0.014, 0.26, 0.004), carbonMat);
          vent.position.set(vx, ventY, ventZ);
          grp.add(vent);
        }
      }

      if (dna.signatures.includes('mercedes_300sl_star_bar')) {
        for (const px of [-0.20, 0.20]) {
          const blisterZ = lerp(zA, zB, 0.48);
          const by = evaluateCarProfile((blisterZ - zMin) / L, g, dna).centerHoodY + 0.016;
          const dome = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.12, 0.032, Math.abs(zB - zA) * 0.56, 0.014), mat), false);
          dome.position.set(px, by, blisterZ);
          grp.add(dome);
        }
      }

      if (g.has_stripes) {
        const stripeMat = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(g.stripe_color || '#ffffff'),
          roughness: 0.16,
          metalness: 0.24,
          clearcoat: 0.94,
        });
        const stripeRowsL = rows.map((r) => [
          [r[0][0] * 0.32, r[0][1] + 0.015, r[0][2]],
          [r[0][0] * 0.08, r[2][1] + 0.004, r[0][2]],
        ]);
        const stripeRowsR = rows.map((r) => [
          [r[4][0] * 0.08, r[2][1] + 0.004, r[4][2]],
          [r[4][0] * 0.32, r[4][1] + 0.015, r[4][2]],
        ]);
        grp.add(new THREE.Mesh(createSurfacePatchGeometry(stripeRowsL, true), stripeMat));
        grp.add(new THREE.Mesh(createSurfacePatchGeometry(stripeRowsR, true), stripeMat));
      }
    }

    return grp;
  }

  const frontHoodPivot = new THREE.Group();
  const frontClamshell = isClassic && g.body_style === 'classic_gt';
  const hoodHingeZ = frontClamshell ? hoodFrontZ : hoodRearZ;
  const hoodHingeY = evaluateCarProfile((hoodHingeZ - zMin) / L, g, dna).upperY + 0.022;
  frontHoodPivot.position.set(0, hoodHingeY, hoodHingeZ);
  const hoodMat = dna.signatures.includes('black_track_hood') ? carbonMat : paintMat;
  const frontHoodPanel = buildCenterTopPanel(hoodRearZ, hoodFrontZ, true, hoodMat, 'closed');
  frontHoodPanel.position.set(0, -hoodHingeY, -hoodHingeZ);
  frontHoodPivot.add(frontHoodPanel);
  root.add(frontHoodPivot);
  registerExplode(frontHoodPivot, new THREE.Vector3(0, 0.56, 0.24));

  const rearDeckPivot = new THREE.Group();
  if (isPickup) {
    const bedFloor = registerMesh(
      new THREE.Mesh(createBevelBoxGeo(W * 0.72, 0.036, deckFrontZ - zMin - 0.14, 0.008), trimMat),
      false
    );
    bedFloor.position.set(0, ride + 0.45, (deckFrontZ + zMin) / 2);
    root.add(bedFloor);
  } else {
    const deckHingeZ = deckFrontZ;
    const deckHingeY = evaluateCarProfile((deckHingeZ - zMin) / L, g, dna).upperY + 0.022;
    rearDeckPivot.position.set(0, deckHingeY, deckHingeZ);
    const deckMat = g.two_tone_rear ? secondaryPaintMat : paintMat;
    const rearDeckPanel = buildCenterTopPanel(deckRearZ, deckFrontZ, false, deckMat, dna.engineDeckStyle);
    rearDeckPanel.position.set(0, -deckHingeY, -deckHingeZ);
    rearDeckPivot.add(rearDeckPanel);
    root.add(rearDeckPivot);
    registerExplode(rearDeckPivot, new THREE.Vector3(0, 0.54, -0.26));
  }

  // ------------------------------------------------------------------
  // 4. SEAMLESS FRONT & REAR VALENCE SHELLS (OPEN LOWER GRILL CAVITIES)
  // ------------------------------------------------------------------
  function buildValenceHalf(zInner, zTip, side, isFront, mat) {
    const rings = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const z = lerp(zInner, zTip, i / steps);
      const u = clamp((z - zMin) / L, 0, 1);
      const p = evaluateCarProfile(u, g, dna);
      const hw = p.flaredHalfW;
      const yb = p.bottomY;
      const yt = p.upperY + 0.018;
      const yc = isFront ? p.centerHoodY + 0.022 : yt + 0.012;
      const ring = [
        [0, yb, z],
        [side * hw * 0.78, yb + 0.008, z],
        [side * hw * 0.99, lerp(yb, yt, 0.28), z],
        [side * hw * 1.006, lerp(yb, yt, 0.56), z],
        [side * hw * 0.90, yt + 0.006, z],
        [side * hw * 0.50, lerp(yt, yc, 0.55), z],
        [0, yc, z],
      ];
      if (side < 0) ring.reverse();
      rings.push(ring);
    }
    if (!isFront) rings.reverse();
    return registerMesh(new THREE.Mesh(createLoftGeometry(rings, false, false), mat));
  }

  for (const side of [-1, 1]) {
    const bMatFront = side > 0 ? paintRightMat : paintMat;
    const bMatRear = g.two_tone_rear ? secondaryPaintMat : bMatFront;
    const fb = buildValenceHalf(hoodFrontZ, zMax - 0.008, side, true, bMatFront);
    root.add(fb);
    registerExplode(fb, new THREE.Vector3(0, 0.02, 0.62));
    if (side > 0) rightCutawayMeshes.push(fb);

    const rb = buildValenceHalf(deckRearZ, zMin + 0.008, side, false, bMatRear);
    root.add(rb);
    registerExplode(rb, new THREE.Vector3(0, 0.02, -0.62));
    if (side > 0) rightCutawayMeshes.push(rb);
  }

  // ------------------------------------------------------------------
  // 5. DETAILED INTERIOR COCKPIT (WOOD OR FORGED CARBON STEERING WHEEL)
  // ------------------------------------------------------------------
  const cabCenterZ = lerp(zCabRear, zCabFront, 0.52);
  const cabLen = Math.max(0.88, (zCabFront - zCabRear) * 0.84);
  const floorY = ride + 0.085;
  const seatBaseY = floorY + 0.11;

  const tub = new THREE.Mesh(createBevelBoxGeo(W * 0.64, 0.030, cabLen, 0.008), dashMat);
  tub.position.set(0, floorY, cabCenterZ);
  root.add(tub);

  const consoleBox = new THREE.Mesh(createBevelBoxGeo(0.20, 0.20, cabLen * 0.74, 0.024), isClassic ? trimMat : carbonMat);
  consoleBox.position.set(0, floorY + 0.12, cabCenterZ + 0.04);
  root.add(consoleBox);

  const shifterBase = new THREE.Mesh(createBevelBoxGeo(0.080, 0.020, 0.10, 0.005), chromeMat);
  shifterBase.position.set(0, floorY + 0.228, cabCenterZ + 0.11);
  root.add(shifterBase);
  const shiftStick = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.009, 0.10, 10), chromeMat);
  shiftStick.position.set(0, floorY + 0.28, cabCenterZ + 0.11);
  shiftStick.rotation.x = 0.18;
  root.add(shiftStick);
  const shiftKnob = new THREE.Mesh(new THREE.SphereGeometry(0.020, 12, 12), isClassic ? new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.35 }) : trimMat);
  shiftKnob.position.set(0, floorY + 0.33, cabCenterZ + 0.12);
  root.add(shiftKnob);

  const dashZ = zCabFront - 0.19;
  const dashY = evaluateCarProfile(g.cabin_start, g, dna).upperY - 0.095;
  const dash = new THREE.Mesh(createBevelBoxGeo(W * 0.64, 0.16, 0.32, 0.032), dashMat);
  dash.position.set(0, dashY, dashZ);
  root.add(dash);

  const cowlHood = new THREE.Mesh(createBevelBoxGeo(0.30, 0.055, 0.16, 0.016), carbonMat);
  cowlHood.position.set(W * 0.165, dashY + 0.090, dashZ - 0.10);
  root.add(cowlHood);

  const cluster = new THREE.Mesh(
    new THREE.PlaneGeometry(0.26, 0.10),
    new THREE.MeshBasicMaterial({ map: tex.clusterMap })
  );
  cluster.position.set(W * 0.165, dashY + 0.045, dashZ - 0.165);
  cluster.rotation.y = Math.PI;
  root.add(cluster);

  const woodRimMat = new THREE.MeshStandardMaterial({ color: 0x6b2d10, roughness: 0.28, metalness: 0.12 });
  const steeringGroup = new THREE.Group();
  const swRim = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.017, 12, 28), isClassic ? woodRimMat : interiorMat);
  steeringGroup.add(swRim);
  if (!isClassic) {
    const swTopMark = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.018, 8, 10, 0.22), caliperMat);
    swTopMark.rotation.z = Math.PI / 2 - 0.11;
    steeringGroup.add(swTopMark);
  }
  const swHub = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.040, 0.030, 16), isClassic ? chromeMat : carbonMat);
  swHub.rotation.x = Math.PI / 2;
  steeringGroup.add(swHub);
  for (let sp = 0; sp < 3; sp++) {
    const ang = sp === 0 ? Math.PI : sp === 1 ? -Math.PI / 3 : Math.PI / 3;
    const spoke = new THREE.Mesh(createBevelBoxGeo(0.020, 0.122, 0.010, 0.003), chromeMat);
    spoke.position.set(Math.sin(ang) * 0.062, Math.cos(ang) * 0.062, 0);
    spoke.rotation.z = -ang;
    steeringGroup.add(spoke);
  }
  steeringGroup.position.set(W * 0.165, dashY + 0.040, dashZ - 0.26);
  steeringGroup.rotation.x = -0.34;
  root.add(steeringGroup);

  for (const sx of [-W * 0.175, W * 0.175]) {
    const seat = createBucketSeatMesh(interiorMat, carbonMat, caliperMat);
    seat.position.set(sx, seatBaseY, cabCenterZ - 0.07);
    root.add(seat);
  }

  if (g.has_rollcage) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(W * 0.29, 0.020, 10, 24, Math.PI), caliperMat);
    hoop.position.set(0, seatBaseY + 0.33, cabCenterZ - 0.23);
    root.add(hoop);
  }

  // ------------------------------------------------------------------
  // 6. FLUSH AUTOMOTIVE GLASSHOUSE (NO GREY END-CAPS BLOCKING WINDOWS!)
  // ------------------------------------------------------------------
  const greenhouseGroup = new THREE.Group();
  if (g.roof_type === 'roadster') {
    const windZ = zCabFront;
    const windBaseY = evaluateCarProfile(g.cabin_start, g, dna).upperY;
    const windW = W * 0.72;
    const windH = H - windBaseY + 0.04;
    const cols = 12;
    const wRows = [[], []];
    for (let c = 0; c <= cols; c++) {
      const f = (c / cols) * 2 - 1;
      const x = f * (windW / 2);
      const zCurve = Math.pow(Math.abs(f), 2) * 0.16;
      wRows[0].push([x, windBaseY, windZ - zCurve]);
      wRows[1].push([x * 0.92, windBaseY + windH * 0.76, windZ - 0.18 - zCurve]);
    }
    greenhouseGroup.add(new THREE.Mesh(createSurfacePatchGeometry(wRows, true), glassMat));
    // Chrome surround frame curve
    const topPts = wRows[1].map((pt3) => new THREE.Vector3(pt3[0], pt3[1], pt3[2]));
    const leftPts = [new THREE.Vector3(wRows[0][0][0], wRows[0][0][1], wRows[0][0][2]), topPts[0]];
    const rightPts = [new THREE.Vector3(wRows[0][cols][0], wRows[0][cols][1], wRows[0][cols][2]), topPts[cols]];
    greenhouseGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topPts), 16, 0.015, 8, false), chromeMat));
    greenhouseGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftPts), 4, 0.015, 8, false), chromeMat));
    greenhouseGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightPts), 4, 0.015, 8, false), chromeMat));

    if (dna.signatures.includes('cobra_rollhoops')) {
      const rollHoop = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.022, 12, 24, Math.PI), chromeMat);
      rollHoop.position.set(W * 0.175, seatBaseY + 0.48, cabCenterZ - 0.28);
      greenhouseGroup.add(rollHoop);
    }
  } else {
    const cabStations = isCyber ? 14 : 32;
    const windRows = [];
    const sideWinL = [];
    const sideWinR = [];
    const rearRows = [];
    const roofRows = [];

    const windEndU = isCyber ? 0.50 : g.cabin_start - (isBoxy ? 0.065 : dna.archetype === 'hyper_teardrop' || dna.archetype === 'wedge_sharp' ? 0.16 : 0.13);
    const isHatchLike = g.roof_type === 'hatch' || g.roof_type === 'suv_box' || g.roof_type === 'wagon';
    const isContFast = g.roof_type === 'fastback' || dna.archetype === 'porsche_911' || g.body_style === 'porsche_gt';
    const rearGlassStartU = isCyber ? 0.48 : g.cabin_end + (isHatchLike ? 0.04 : isContFast ? 0.15 : 0.10);

    for (let i = 0; i <= cabStations; i++) {
      const uStart = isCyber ? 0.91 : g.cabin_start + 0.015;
      const uEnd = isCyber ? 0.04 : (isContFast ? Math.max(0.05, g.cabin_end - 0.07) : Math.max(0.04, g.cabin_end - (isHatchLike ? 0.03 : 0.02)));
      const u = lerp(uStart, uEnd, i / cabStations);
      const p = evaluateCarProfile(u, g, dna);
      if (!p.hasCabin) continue;

      const baseW = p.halfW * 0.86;
      const topW = p.roofHalfW;
      const yb = p.upperY - 0.012;
      const yt = Math.max(yb + 0.03, p.roofY);
      const curveFwd = dna.windshieldCurve * 0.065;

      if (u >= windEndU) {
        // Curved Front Windshield Patch (ZERO flat end-cap polygons!)
        windRows.push([
          [-baseW * 0.96, yb, p.z - curveFwd * 0.3],
          [-baseW * 0.50, lerp(yb, yt, 0.58), p.z + curveFwd * 0.4],
          [0, lerp(yb, yt, 0.65), p.z + curveFwd],
          [baseW * 0.50, lerp(yb, yt, 0.58), p.z + curveFwd * 0.4],
          [baseW * 0.96, yb, p.z - curveFwd * 0.3],
        ]);
      }

      if (u <= rearGlassStartU) {
        // Sloped Rear Window Patch
        rearRows.push([
          [-topW * 0.90, yt - 0.012, p.z],
          [0, yt, p.z - dna.windshieldCurve * 0.02],
          [topW * 0.90, yt - 0.012, p.z],
        ]);
      }

      // Swept Side Window Strips (Tumblehome curves smoothly upward)
      sideWinL.push([
        [-baseW, yb + 0.01, p.z],
        [-lerp(baseW, topW, 0.55), lerp(yb, yt, 0.56), p.z],
        [-topW * 0.97, yt - 0.016, p.z],
      ]);
      sideWinR.push([
        [topW * 0.97, yt - 0.016, p.z],
        [lerp(baseW, topW, 0.55), lerp(yb, yt, 0.56), p.z],
        [baseW, yb + 0.01, p.z],
      ]);

      // Solid Painted Roof Panel
      if (u <= windEndU + 0.025 && u >= rearGlassStartU - 0.025) {
        const db = dna.signatures.includes('double_bubble_roof') ? -0.016 : 0;
        roofRows.push([
          [-topW * 1.02, yt - 0.022, p.z],
          [-topW * 0.94, yt + 0.016, p.z],
          [-topW * 0.45, yt + 0.022 + Math.abs(db) * 0.4, p.z],
          [0, yt + 0.024 + db, p.z],
          [topW * 0.45, yt + 0.022 + Math.abs(db) * 0.4, p.z],
          [topW * 0.94, yt + 0.016, p.z],
          [topW * 1.02, yt - 0.022, p.z],
        ]);
      }
    }

    if (windRows.length >= 2) {
      greenhouseGroup.add(new THREE.Mesh(createSurfacePatchGeometry(windRows, true), glassMat));
    }
    if (rearRows.length >= 2) {
      greenhouseGroup.add(new THREE.Mesh(createSurfacePatchGeometry(rearRows, true), glassMat));
    }
    if (sideWinL.length >= 2) {
      greenhouseGroup.add(new THREE.Mesh(createSurfacePatchGeometry(sideWinL, true), glassMat));
      greenhouseGroup.add(new THREE.Mesh(createSurfacePatchGeometry(sideWinR, true), glassMat));
    }

    const roofMat = g.roof_type === 'black_canopy' || dna.signatures.includes('koenigsegg_carbon')
      ? secondaryPaintMat
      : paintMat;
    if (roofRows.length >= 2) {
      greenhouseGroup.add(registerMesh(new THREE.Mesh(createSurfacePatchGeometry(roofRows, true), roofMat)));
    }

    // Sleek Contoured A, B, C Pillars + Cantrail Tubes + Ford GT Flying Buttresses
    const pWindBase = evaluateCarProfile(g.cabin_start + 0.015, g, dna);
    const pWindTop = evaluateCarProfile(windEndU, g, dna);
    const pRearTop = evaluateCarProfile(rearGlassStartU, g, dna);
    const rearBotU = isContFast ? Math.max(0.05, g.cabin_end - 0.07) : Math.max(0.04, g.cabin_end - 0.02);
    const pRearBot = evaluateCarProfile(rearBotU, g, dna);

    for (const side of [-1, 1]) {
      const pMat = side > 0 && g.roof_type !== 'black_canopy' ? paintRightMat : roofMat;

      // Continuous swept A-Pillar + Cantrail + C-Pillar Arch!
      const railCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * pWindBase.halfW * 0.87, pWindBase.upperY + 0.005, pWindBase.z),
        new THREE.Vector3(side * lerp(pWindBase.halfW * 0.87, pWindTop.roofHalfW, 0.55), lerp(pWindBase.upperY, pWindTop.roofY, 0.58), lerp(pWindBase.z, pWindTop.z, 0.55)),
        new THREE.Vector3(side * pWindTop.roofHalfW * 0.99, pWindTop.roofY - 0.005, pWindTop.z),
        new THREE.Vector3(side * pRearTop.roofHalfW * 0.99, pRearTop.roofY - 0.005, pRearTop.z),
        new THREE.Vector3(side * lerp(pRearBot.halfW * 0.86, pRearTop.roofHalfW, 0.5), lerp(pRearBot.upperY, pRearTop.roofY, 0.55), lerp(pRearBot.z, pRearTop.z, 0.5)),
        new THREE.Vector3(side * (dna.signatures.includes('ford_gt_flying_buttresses') ? pRearBot.halfW * 0.94 : pRearBot.halfW * 0.86), pRearBot.upperY + 0.005, pRearBot.z),
      ]);
      const railTube = registerMesh(
        new THREE.Mesh(new THREE.TubeGeometry(railCurve, 28, isBoxy ? 0.028 : 0.026, 8, false), pMat),
        false
      );
      greenhouseGroup.add(railTube);

      if (dna.signatures.includes('ford_gt_flying_buttresses')) {
        // Real open hollow Ford GT flying buttresses arching out to the rear fenders!
        const butCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * pRearTop.roofHalfW * 0.96, pRearTop.roofY - 0.02, pRearTop.z),
          new THREE.Vector3(side * (halfW * 0.72), lerp(pRearTop.roofY, pRearBot.upperY, 0.45), lerp(pRearTop.z, deckRearZ, 0.48)),
          new THREE.Vector3(side * (halfW * 0.88), pRearBot.upperY + 0.02, deckRearZ + 0.14),
        ]);
        const buttress = registerMesh(new THREE.Mesh(new THREE.TubeGeometry(butCurve, 16, 0.044, 6, false), paintMat), false);
        buttress.scale.set(0.75, 1.35, 1.0);
        greenhouseGroup.add(buttress);
      }

      if (!isCyber) {
        const bU = clamp(lerp(g.cabin_end, g.cabin_start, 0.46), 0.1, 0.9);
        const pb = evaluateCarProfile(bU, g, dna);
        if (pb.hasCabin) {
          const bStart = new THREE.Vector3(side * pb.halfW * 0.87, pb.upperY, pb.z);
          const bEnd = new THREE.Vector3(side * pb.roofHalfW * 0.98, pb.roofY, pb.z);
          const bVec = new THREE.Vector3().subVectors(bEnd, bStart);
          const bPillar = new THREE.Mesh(createBevelBoxGeo(0.028, bVec.length(), 0.056, 0.006), trimMat);
          bPillar.position.copy(bStart).addScaledVector(bVec, 0.5);
          bPillar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), bVec.clone().normalize());
          greenhouseGroup.add(bPillar);
        }
      }
    }

    // Flush windshield wiper blades
    for (const wx of [-0.21, 0.18]) {
      const wiper = new THREE.Mesh(createBevelBoxGeo(0.40, 0.012, 0.018, 0.003), trimMat);
      wiper.position.set(wx, pWindBase.upperY + 0.02, pWindBase.z + 0.01);
      wiper.rotation.z = 0.07;
      greenhouseGroup.add(wiper);
    }

    // Roof aero details (Scoops / Shark fin / Defender Alpine Light windows / Evo Vortex Fins)
    if (dna.signatures.includes('p1_roof_snorkel') || g.intake_style === 'roof_scoop') {
      const scoop = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.22, 0.088, 0.46, 0.022), carbonMat), false);
      scoop.position.set(0, H + 0.036, cabCenterZ - 0.04);
      greenhouseGroup.add(scoop);
      const sIn = new THREE.Mesh(createBevelBoxGeo(0.18, 0.056, 0.03, 0.006), grilleMeshMat);
      sIn.position.set(0, H + 0.040, cabCenterZ + 0.19);
      greenhouseGroup.add(sIn);
    } else if (dna.signatures.includes('evo_vortex_roof')) {
      for (let vx = -3; vx <= 3; vx++) {
        const fin = new THREE.Mesh(createBevelBoxGeo(0.014, 0.028, 0.07, 0.004), trimMat);
        fin.position.set(vx * 0.13, H + 0.022, zCabRear + 0.14);
        greenhouseGroup.add(fin);
      }
    } else if (dna.signatures.includes('countach_ear_boxes')) {
      for (const sx of [-1, 1]) {
        const ear = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.16, 0.14, 0.38, 0.018), paintMat), false);
        ear.position.set(sx * (W * 0.32), H - 0.12, zCabRear - 0.10);
        greenhouseGroup.add(ear);
      }
    }
  }
  root.add(greenhouseGroup);
  registerExplode(greenhouseGroup, new THREE.Vector3(0, 0.84, 0));

  // ------------------------------------------------------------------
  // 7. SURFACE-CONFORMING GRILLES, SPLITTERS & HEADLIGHTS
  // ------------------------------------------------------------------
  const frontTrimGroup = new THREE.Group();
  const rearTrimGroup = new THREE.Group();
  const exhaustGroup = new THREE.Group();
  const frontC = sampleFrontSurface(0, 0.45, g, dna);

  // Flush sculpted front splitter
  const splitterMat = isClassic ? chromeMat : carbonMat;
  const splitter = registerMesh(
    new THREE.Mesh(createBevelBoxGeo(W * (isBoxy ? 0.88 : 0.84), 0.032, 0.18, 0.010), splitterMat),
    false
  );
  splitter.position.set(0, ride + 0.024, zMax - 0.04);
  frontTrimGroup.add(splitter);

  if (dna.signatures.includes('splitter_diveplanes') && !isClassic && !isBoxy) {
    for (const sx of [-1, 1]) {
      const spEdge = sampleFrontSurface(sx * 0.90, 0.16, g, dna);
      const winglet = new THREE.Mesh(createBevelBoxGeo(0.016, 0.075, 0.15, 0.005), carbonMat);
      winglet.position.set(spEdge.x, ride + 0.068, spEdge.z - 0.02);
      winglet.rotation.y = spEdge.yaw;
      frontTrimGroup.add(winglet);
    }
  }

  if (dna.chromeBumpers) {
    // Authentic Curved Wraparound Chrome Bumpers for Classic GTs
    const bPts = [];
    for (let i = -8; i <= 8; i++) {
      const f = i / 8;
      const ptF = sampleFrontSurface(f, 0.32, g, dna);
      bPts.push(new THREE.Vector3(ptF.x, ptF.y, ptF.z + 0.025));
    }
    const fBumper = registerMesh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bPts), 24, 0.028, 10, false), chromeMat), false);
    frontTrimGroup.add(fBumper);

    const bRearPts = [];
    for (let i = -8; i <= 8; i++) {
      const f = i / 8;
      const ptR = sampleRearSurface(f, 0.36, g, dna);
      bRearPts.push(new THREE.Vector3(ptR.x, ptR.y, ptR.z - 0.025));
    }
    const rBumper = registerMesh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bRearPts), 24, 0.028, 10, false), chromeMat), false);
    rearTrimGroup.add(rBumper);
  }

  const gStyle = g.grille_style || 'splitter_wide';
  const gfP = sampleFrontSurface(0, 0.44, g, dna);
  if (gStyle === 'horseshoe') {
    const horse = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.026, 12, 24, Math.PI), chromeMat);
    horse.position.set(0, gfP.y - 0.01, gfP.z + 0.008);
    frontTrimGroup.add(horse);
    const horseIn = new THREE.Mesh(new THREE.CircleGeometry(0.155, 22), grilleMeshMat);
    horseIn.position.set(0, gfP.y - 0.01, gfP.z + 0.004);
    frontTrimGroup.add(horseIn);
  } else if (gStyle === 'split_kidney') {
    const kFrameMat = dna.signatures.includes('m5_gold_halos') ? goldBronzeMat : chromeMat;
    for (const kx of [-0.145, 0.145]) {
      const kp = sampleFrontSurface(kx / (halfW * 0.9), 0.54, g, dna);
      const kidney = new THREE.Mesh(createBevelBoxGeo(0.20, 0.15, 0.036, 0.012), grilleMeshMat);
      kidney.position.set(kp.x, kp.y, kp.z);
      kidney.rotation.set(kp.pitch, kp.yaw, 0);
      frontTrimGroup.add(kidney);
      const rim = new THREE.Mesh(createBevelBoxGeo(0.22, 0.17, 0.024, 0.010), kFrameMat);
      rim.position.set(kp.x, kp.y, kp.z - 0.006);
      rim.rotation.set(kp.pitch, kp.yaw, 0);
      frontTrimGroup.add(rim);
    }
  } else if (dna.signatures.includes('mercedes_300sl_star_bar')) {
    const mFrame = new THREE.Mesh(createBevelBoxGeo(W * 0.46, 0.17, 0.036, 0.03), grilleMeshMat);
    mFrame.position.set(0, gfP.y + 0.01, gfP.z + 0.004);
    frontTrimGroup.add(mFrame);
    const hBar = new THREE.Mesh(createBevelBoxGeo(W * 0.44, 0.028, 0.044, 0.008), chromeMat);
    hBar.position.set(0, gfP.y + 0.01, gfP.z + 0.008);
    frontTrimGroup.add(hBar);
    const starRing = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.012, 10, 20), chromeMat);
    starRing.position.set(0, gfP.y + 0.01, gfP.z + 0.020);
    frontTrimGroup.add(starRing);
  } else if (dna.signatures.includes('ferrari_250_nostrils')) {
    const mouth = new THREE.Mesh(createBevelBoxGeo(W * 0.42, 0.15, 0.036, 0.025), grilleMeshMat);
    mouth.position.set(0, gfP.y - 0.02, gfP.z + 0.004);
    frontTrimGroup.add(mouth);
    for (const nx of [-0.17, 0, 0.17]) {
      const nos = new THREE.Mesh(createBevelBoxGeo(0.11, 0.042, 0.028, 0.012), grilleMeshMat);
      nos.position.set(nx, gfP.y + 0.09, gfP.z - 0.02);
      frontTrimGroup.add(nos);
    }
  } else if (gStyle === 'scudetto') {
    const tri = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.26, 3), carbonMat);
    tri.rotation.z = Math.PI;
    tri.scale.set(1, 1, 0.14);
    tri.position.set(0, gfP.y, gfP.z + 0.008);
    frontTrimGroup.add(tri);
    const triIn = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.21, 3), grilleMeshMat);
    triIn.rotation.z = Math.PI;
    triIn.scale.set(1, 1, 0.16);
    triIn.position.set(0, gfP.y + 0.01, gfP.z + 0.012);
    frontTrimGroup.add(triIn);
  } else if (gStyle === 'panamericana') {
    const gBox = new THREE.Mesh(createBevelBoxGeo(0.88, 0.26, 0.04, 0.010), grilleMeshMat);
    gBox.position.set(0, gfP.y + 0.04, gfP.z + 0.004);
    frontTrimGroup.add(gBox);
    for (let s = -5; s <= 5; s++) {
      const slat = new THREE.Mesh(createBevelBoxGeo(0.016, 0.23, 0.048, 0.004), chromeMat);
      slat.position.set(s * 0.072, gfP.y + 0.04, gfP.z + 0.008);
      frontTrimGroup.add(slat);
    }
  } else if (gStyle === 'raptor_bold') {
    const rGrille = new THREE.Mesh(createBevelBoxGeo(W * 0.64, 0.26, 0.05, 0.012), grilleMeshMat);
    rGrille.position.set(0, gfP.y + 0.04, gfP.z + 0.006);
    frontTrimGroup.add(rGrille);
    const bar = new THREE.Mesh(createBevelBoxGeo(W * 0.60, 0.075, 0.06, 0.010), trimMat);
    bar.position.set(0, gfP.y + 0.04, gfP.z + 0.010);
    frontTrimGroup.add(bar);
    for (const ax of [-0.14, 0, 0.14]) {
      const marker = new THREE.Mesh(createBevelBoxGeo(0.042, 0.018, 0.025, 0.004), amberMat);
      marker.position.set(ax, gfP.y + 0.15, gfP.z + 0.014);
      frontTrimGroup.add(marker);
    }
  } else if (gStyle === 'intercooler') {
    const icBox = new THREE.Mesh(createBevelBoxGeo(W * 0.46, 0.17, 0.04, 0.010), grilleMeshMat);
    icBox.position.set(0, gfP.y - 0.04, gfP.z + 0.004);
    frontTrimGroup.add(icBox);
    const icCore = new THREE.Mesh(createBevelBoxGeo(W * 0.36, 0.125, 0.048, 0.006), chromeMat);
    icCore.position.set(0, gfP.y - 0.04, gfP.z + 0.006);
    frontTrimGroup.add(icCore);
  } else if (dna.signatures.includes('charger_split_grille')) {
    const wide = new THREE.Mesh(createBevelBoxGeo(W * 0.72, 0.16, 0.04, 0.008), grilleMeshMat);
    wide.position.set(0, gfP.y + 0.02, gfP.z + 0.005);
    frontTrimGroup.add(wide);
    const divider = new THREE.Mesh(createBevelBoxGeo(0.036, 0.18, 0.052, 0.008), chromeMat);
    divider.position.set(0, gfP.y + 0.02, gfP.z + 0.010);
    frontTrimGroup.add(divider);
  } else if (gStyle === 'f1_split' || dna.signatures.includes('laferrari_f1_pylon')) {
    const pylon = new THREE.Mesh(createBevelBoxGeo(0.11, 0.18, 0.06, 0.014), paintMat);
    pylon.position.set(0, gfP.y - 0.01, gfP.z + 0.008);
    frontTrimGroup.add(pylon);
    for (const sx of [-1, 1]) {
      const intakeP = sampleFrontSurface(sx * 0.44, 0.32, g, dna);
      const intake = new THREE.Mesh(createBevelBoxGeo(W * 0.24, 0.13, 0.042, 0.010), grilleMeshMat);
      intake.position.set(intakeP.x, intakeP.y, intakeP.z);
      intake.rotation.set(intakeP.pitch, intakeP.yaw, 0);
      frontTrimGroup.add(intake);
    }
  } else if (gStyle !== 'ev_clean') {
    const gBox = new THREE.Mesh(createBevelBoxGeo(W * 0.54, 0.15, 0.042, 0.012), grilleMeshMat);
    gBox.position.set(0, gfP.y - 0.02, gfP.z + 0.005);
    frontTrimGroup.add(gBox);
  }

  // ------------------------------------------------------------------
  // 8. FLUSH SURFACE-CONFORMING HEADLIGHTS + GLASS LENS COVERS
  // ------------------------------------------------------------------
  const hStyle = g.headlight_style || 'sleek_led';
  for (const side of [-1, 1]) {
    const hp = sampleFrontSurface(side * 0.64, 0.72, g, dna);

    if (g.has_popups) {
      const podPivot = new THREE.Group();
      podPivot.position.set(hp.x * 0.94, hp.y + 0.02, hp.z - 0.22);
      const lid = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.24, 0.075, 0.20, 0.014), paintMat), false);
      lid.position.set(0, 0, 0.10);
      podPivot.add(lid);
      const lampHousing = new THREE.Mesh(createBevelBoxGeo(0.21, 0.056, 0.025, 0.005), trimMat);
      lampHousing.position.set(0, -0.008, 0.205);
      podPivot.add(lampHousing);
      const lamp = new THREE.Mesh(createBevelBoxGeo(0.18, 0.042, 0.016, 0.004), headlightMat);
      lamp.position.set(0, -0.008, 0.215);
      podPivot.add(lamp);
      frontTrimGroup.add(podPivot);
      popups.push(podPivot);
    } else if (hStyle === 'bar_futuristic') {
      if (side === 1) {
        const barPts = [];
        for (let b = -6; b <= 6; b++) {
          const bf = b / 6;
          const bp = sampleFrontSurface(bf * 0.82, 0.76, g, dna);
          barPts.push(new THREE.Vector3(bp.x, bp.y, bp.z + 0.012));
        }
        frontTrimGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(barPts), 20, 0.018, 8, false), drlMat));
      }
    } else {
      const hlMount = new THREE.Group();
      hlMount.position.set(hp.x, hp.y, hp.z + 0.006);
      hlMount.rotation.set(hp.pitch, hp.yaw, 0);

      if (hStyle === 'round_classic' || hStyle === 'quad_round_rally') {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.012, 12, 24), chromeMat);
        hlMount.add(ring);
        const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.076, 0.044, 24), headlightMat);
        lens.rotation.x = Math.PI / 2;
        hlMount.add(lens);
        if (dna.signatures.includes('plexi_headlight_covers')) {
          const dome = new THREE.Mesh(new THREE.SphereGeometry(0.086, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), lensGlassMat);
          dome.rotation.x = Math.PI / 2;
          hlMount.add(dome);
        }
        if (hStyle === 'quad_round_rally') {
          const innerLamp = new THREE.Mesh(new THREE.CylinderGeometry(0.060, 0.060, 0.044, 20), headlightMat);
          innerLamp.rotation.x = Math.PI / 2;
          innerLamp.position.set(-side * 0.155, -0.008, 0.01);
          hlMount.add(innerLamp);
        }
      } else if (hStyle === 'quad_halo') {
        for (const offset of [0, -side * 0.15]) {
          const halo = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.010, 10, 22), drlMat);
          halo.position.x = offset;
          hlMount.add(halo);
          const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.034, 14, 12), headlightMat);
          bulb.position.x = offset;
          hlMount.add(bulb);
        }
      } else if (hStyle === 'vertical_blade') {
        const blade = new THREE.Mesh(createBevelBoxGeo(0.075, 0.21, 0.042, 0.010), headlightMat);
        blade.rotation.x = -0.52;
        hlMount.add(blade);
      } else if (hStyle === 'hex_aggro') {
        const housing = new THREE.Mesh(createBevelBoxGeo(0.24, 0.072, 0.048, 0.012), trimMat);
        hlMount.add(housing);
        const yMain = new THREE.Mesh(createBevelBoxGeo(0.19, 0.018, 0.052, 0.004), drlMat);
        hlMount.add(yMain);
        const yArm = new THREE.Mesh(createBevelBoxGeo(0.10, 0.016, 0.052, 0.004), drlMat);
        yArm.position.set(side * 0.045, 0.018, 0);
        yArm.rotation.z = side * 0.45;
        hlMount.add(yArm);
      } else if (hStyle === 'quad_led' || hStyle === 'pixel_led' || hStyle === 'quad_rect' || hStyle === 'rect_retro') {
        const housing = new THREE.Mesh(createBevelBoxGeo(0.24, 0.074, 0.044, 0.010), trimMat);
        hlMount.add(housing);
        const count = hStyle === 'quad_led' || hStyle === 'pixel_led' ? 4 : 2;
        for (let k = 0; k < count; k++) {
          const lx = (k - (count - 1) / 2) * (0.18 / count);
          const cube = new THREE.Mesh(createBevelBoxGeo(0.036, 0.040, 0.048, 0.006), hStyle === 'quad_led' || hStyle === 'pixel_led' ? drlMat : headlightMat);
          cube.position.x = lx;
          hlMount.add(cube);
        }
      } else {
        const housing = new THREE.Mesh(createBevelBoxGeo(0.24, 0.070, 0.046, 0.012), trimMat);
        hlMount.add(housing);
        const proj = new THREE.Mesh(new THREE.SphereGeometry(0.024, 14, 12), headlightMat);
        proj.position.set(0, 0.006, 0.014);
        hlMount.add(proj);
        const strip = new THREE.Mesh(createBevelBoxGeo(0.21, 0.018, 0.050, 0.004), drlMat);
        strip.position.set(0, -0.018, 0.004);
        hlMount.add(strip);
        const glassCover = new THREE.Mesh(createBevelBoxGeo(0.25, 0.074, 0.014, 0.004), lensGlassMat);
        glassCover.position.set(0, 0, 0.025);
        hlMount.add(glassCover);
      }

      frontTrimGroup.add(hlMount);
    }

    const spot = new THREE.SpotLight(0xe0f2fe, 0, 20, Math.PI / 5.5, 0.5, 1.4);
    spot.position.set(hp.x, hp.y, hp.z + 0.06);
    spot.target.position.set(hp.x * 0.8, 0.05, zMax + 8.5);
    root.add(spot);
    root.add(spot.target);
    headlightLights.push(spot);
  }

  // ------------------------------------------------------------------
  // 9. SURFACE-CONFORMING REAR DIFFUSER, TAILLIGHTS & EXHAUSTS
  // ------------------------------------------------------------------
  const tailZ = zMin + 0.01;
  const diffuser = registerMesh(
    new THREE.Mesh(createBevelBoxGeo(W * 0.70, 0.092, 0.16, 0.016), carbonMat),
    false
  );
  diffuser.position.set(0, ride + 0.076, tailZ + 0.04);
  rearTrimGroup.add(diffuser);
  for (let fin = -2; fin <= 2; fin++) {
    const finMesh = new THREE.Mesh(createBevelBoxGeo(0.016, 0.105, 0.22, 0.005), carbonMat);
    finMesh.position.set(fin * 0.21, ride + 0.076, tailZ + 0.02);
    rearTrimGroup.add(finMesh);
  }

  const tStyle = g.taillight_style || 'sleek_led';
  if (tStyle === 'bar_futuristic') {
    const barPts = [];
    for (let b = -6; b <= 6; b++) {
      const bp = sampleRearSurface((b / 6) * 0.80, 0.70, g, dna);
      barPts.push(new THREE.Vector3(bp.x, bp.y, bp.z - 0.012));
    }
    rearTrimGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(barPts), 20, 0.020, 8, false), taillightMat));
  } else {
    for (const side of [-1, 1]) {
      const rp = sampleRearSurface(side * 0.64, 0.70, g, dna);
      const tlMount = new THREE.Group();
      tlMount.position.set(rp.x, rp.y, rp.z - 0.010);
      tlMount.rotation.set(rp.pitch, rp.yaw, 0);

      if (tStyle === 'quad_round' || tStyle === 'round_classic') {
        const offsets = tStyle === 'quad_round' ? [0, -side * 0.15] : [0];
        for (const off of offsets) {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.014, 12, 22), taillightMat);
          ring.position.x = off;
          tlMount.add(ring);
          const center = new THREE.Mesh(new THREE.CircleGeometry(0.032, 16), trimMat);
          center.rotation.y = Math.PI;
          center.position.set(off, 0, -0.002);
          tlMount.add(center);
        }
      } else if (tStyle === 'triple_bars') {
        for (let b = 0; b < 3; b++) {
          const bar = new THREE.Mesh(createBevelBoxGeo(0.038, 0.14, 0.036, 0.007), taillightMat);
          bar.position.x = -side * b * 0.072;
          tlMount.add(bar);
        }
      } else if (tStyle === 'hex_aggro') {
        const bar = new THREE.Mesh(createBevelBoxGeo(0.24, 0.028, 0.036, 0.006), taillightMat);
        tlMount.add(bar);
        const yUp = new THREE.Mesh(createBevelBoxGeo(0.09, 0.022, 0.036, 0.005), taillightMat);
        yUp.position.set(side * 0.10, 0.025, 0);
        yUp.rotation.z = side * 0.55;
        tlMount.add(yUp);
      } else {
        const housing = new THREE.Mesh(createBevelBoxGeo(0.28, 0.068, 0.038, 0.008), trimMat);
        tlMount.add(housing);
        const tl = new THREE.Mesh(createBevelBoxGeo(0.24, 0.042, 0.042, 0.006), taillightMat);
        tlMount.add(tl);
      }
      rearTrimGroup.add(tlMount);
    }
  }

  const plateP = sampleRearSurface(0, 0.44, g, dna);
  const plate = new THREE.Mesh(
    createBevelBoxGeo(0.36, 0.090, 0.016, 0.004),
    new THREE.MeshStandardMaterial({ map: tex.plateMap, roughness: 0.35 })
  );
  plate.position.set(plateP.x, plateP.y - 0.04, plateP.z - 0.014);
  rearTrimGroup.add(plate);

  // Exhaust Pipes (anchored to chassis so revealed cleanly when rear fascia explodes!)
  const exStyle = g.exhaust_style || 'quad_round';
  const addPipe = (x, y, z, r = 0.040, isVertical = false) => {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.92, 0.13, 20), chromeMat);
    if (!isVertical) pipe.rotation.x = Math.PI / 2;
    pipe.position.set(x, y, z);
    exhaustGroup.add(pipe);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(r * 0.74, 16), trimMat);
    if (!isVertical) hole.rotation.y = Math.PI;
    else hole.rotation.x = -Math.PI / 2;
    hole.position.set(x, y + (isVertical ? 0.066 : 0), z - (isVertical ? 0 : 0.066));
    exhaustGroup.add(hole);
  };

  const exY = ride + 0.115;
  const rpMid = sampleRearSurface(0, 0.55, g, dna);
  if (dna.signatures.includes('huayra_quad_exhaust_ring')) {
    const ringBg = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.03, 24), carbonMat);
    ringBg.rotation.x = Math.PI / 2;
    ringBg.position.set(0, rpMid.y - 0.04, tailZ);
    exhaustGroup.add(ringBg);
    for (const [px, py] of [[-0.06, 0.06], [0.06, 0.06], [-0.06, -0.06], [0.06, -0.06]]) {
      addPipe(px, rpMid.y - 0.04 + py, tailZ - 0.01, 0.038);
    }
  } else if (dna.signatures.includes('g63_side_exhausts')) {
    for (const s of [-1, 1]) {
      for (const tz of [zRear + archR + 0.10, zRear + archR + 0.22]) {
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.14, 16), chromeMat);
        pipe.rotation.z = Math.PI / 2;
        pipe.position.set(s * (halfW + 0.02), ride + 0.05, tz);
        exhaustGroup.add(pipe);
      }
    }
  } else if (exStyle === 'quad_round') {
    for (const s of [-1, 1]) {
      addPipe(s * W * 0.27, exY, tailZ);
      addPipe(s * (W * 0.27 - 0.095), exY, tailZ);
    }
  } else if (exStyle === 'triple_center') {
    addPipe(-0.08, exY + 0.02, tailZ, 0.036);
    addPipe(0, exY + 0.02, tailZ, 0.042);
    addPipe(0.08, exY + 0.02, tailZ, 0.036);
  } else if (exStyle === 'quad_center') {
    for (const ox of [-0.135, -0.045, 0.045, 0.135]) addPipe(ox, exY + 0.02, tailZ, 0.034);
  } else if (exStyle === 'center_dual' || exStyle === 'hex_center') {
    addPipe(-0.068, exY + 0.04, tailZ, 0.046);
    addPipe(0.068, exY + 0.04, tailZ, 0.046);
  } else if (exStyle === 'dual_high') {
    addPipe(-0.115, rpMid.y - 0.03, tailZ, 0.048);
    addPipe(0.115, rpMid.y - 0.03, tailZ, 0.048);
  } else if (exStyle === 'top_mounted') {
    const deckY = evaluateCarProfile(0.20, g, dna).upperY + 0.04;
    addPipe(-0.135, deckY, zMin + 0.22 * L, 0.052, true);
    addPipe(0.135, deckY, zMin + 0.22 * L, 0.052, true);
  } else if (exStyle === 'side_pipes') {
    for (const s of [-1, 1]) {
      const sidePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, (doorFrontZ - doorRearZ) * 0.84, 16), chromeMat);
      sidePipe.rotation.x = Math.PI / 2;
      sidePipe.position.set(s * (halfW + 0.022), ride + 0.04, (doorFrontZ + doorRearZ) / 2);
      exhaustGroup.add(sidePipe);
    }
  } else if (exStyle === 'dual_left') {
    addPipe(W * 0.26, exY, tailZ, 0.034);
    addPipe(W * 0.26 - 0.075, exY, tailZ, 0.034);
  }

  if (g.has_spare_tire || dna.signatures.includes('g63_spare_cover')) {
    const spare = buildWheelMesh(wheelR * 0.88, wheelW * 0.78, g.spoke_style, caliperMat, chromeMat, trimMat, paintMat, tex, 1, true, null);
    spare.outerGroup.rotation.y = Math.PI / 2;
    spare.outerGroup.position.set(0, rpMid.y + 0.06, tailZ - wheelW * 0.40);
    rearTrimGroup.add(spare.outerGroup);
  }

  // ------------------------------------------------------------------
  // 10. CAMBERED AIRFOIL SPOILERS & CAR-SPECIFIC REAR AERO
  // ------------------------------------------------------------------
  const spType = g.spoiler_type || 'none';
  const deckAtTail = evaluateCarProfile(0.05, g, dna).upperY + 0.022;
  const wingZ = zMin + 0.14;
  const spoilerGroup = new THREE.Group();

  if (spType === 'gt_wing' || spType === 'swan_neck' || spType === 'active_wing') {
    const wingY = spType === 'swan_neck' ? H + 0.04 : deckAtTail + (spType === 'active_wing' ? 0.21 : 0.27);
    const wingSpan = W * 0.88;
    const wingMat = spType === 'swan_neck' || spType === 'gt_wing' ? carbonMat : paintMat;
    const wingBlade = registerMesh(new THREE.Mesh(createAirfoilWingGeo(wingSpan, 0.23, 0.032), wingMat), false);
    wingBlade.position.set(0, wingY, wingZ);
    wingBlade.rotation.x = 0.09;
    spoilerGroup.add(wingBlade);

    for (const s of [-1, 1]) {
      const endplate = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.015, 0.15, 0.28, 0.005), wingMat), false);
      endplate.position.set(s * (wingSpan / 2), wingY, wingZ);
      spoilerGroup.add(endplate);
      const uprightH = wingY - deckAtTail + 0.04;
      const upright = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.022, uprightH, 0.11, 0.005), carbonMat), false);
      upright.position.set(s * (W * 0.22), deckAtTail + uprightH / 2 - 0.02, wingZ + 0.03);
      spoilerGroup.add(upright);
    }
  } else if (spType === 'f40_integrated') {
    const wingY = deckAtTail + 0.28;
    const wingTop = registerMesh(new THREE.Mesh(createAirfoilWingGeo(W * 0.90, 0.24, 0.036), paintMat), false);
    wingTop.position.set(0, wingY, wingZ + 0.02);
    spoilerGroup.add(wingTop);
    for (const s of [-1, 1]) {
      const sideLeg = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.052, wingY - deckAtTail + 0.05, 0.28, 0.014), paintMat), false);
      sideLeg.position.set(s * (W * 0.43), (wingY + deckAtTail) / 2, wingZ + 0.04);
      spoilerGroup.add(sideLeg);
    }
  } else if (spType === 'whale_tail') {
    const base = registerMesh(new THREE.Mesh(createBevelBoxGeo(W * 0.66, 0.072, 0.44, 0.020), paintMat), false);
    base.position.set(0, deckAtTail + 0.05, wingZ + 0.20);
    spoilerGroup.add(base);
    const rubberLip = registerMesh(new THREE.Mesh(createBevelBoxGeo(W * 0.70, 0.044, 0.48, 0.014), trimMat), false);
    rubberLip.position.set(0, deckAtTail + 0.09, wingZ + 0.20);
    spoilerGroup.add(rubberLip);
  } else if (spType === 'hoop_supra') {
    const hoop = registerMesh(new THREE.Mesh(new THREE.TorusGeometry(W * 0.34, 0.038, 14, 28, Math.PI), paintMat), false);
    hoop.scale.set(1.1, 0.55, 1.3);
    hoop.position.set(0, deckAtTail + 0.02, wingZ + 0.08);
    spoilerGroup.add(hoop);
  } else if (spType === 'twin_fins' || dna.signatures.includes('jesko_twin_fins')) {
    for (const s of [-1, 1]) {
      const fin = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.024, 0.34, 0.45, 0.008), carbonMat), false);
      fin.position.set(s * 0.32, deckAtTail + 0.16, wingZ + 0.12);
      fin.rotation.x = -0.35;
      spoilerGroup.add(fin);
    }
  } else if (spType === 'roof_rally') {
    const rWing = registerMesh(new THREE.Mesh(createAirfoilWingGeo(W * 0.72, 0.21, 0.030), paintMat), false);
    rWing.position.set(0, H + 0.04, zCabRear - 0.05);
    rWing.rotation.x = 0.20;
    spoilerGroup.add(rWing);
  } else if (spType === 'ducktail' || spType === 'lip') {
    const lipH = spType === 'ducktail' ? 0.11 : 0.048;
    const lip = registerMesh(
      new THREE.Mesh(createBevelBoxGeo(W * 0.72, lipH, 0.095, 0.014), spType === 'lip' ? carbonMat : paintMat),
      false
    );
    lip.position.set(0, deckAtTail + lipH * 0.35, wingZ);
    lip.rotation.x = -0.35;
    spoilerGroup.add(lip);
  }
  root.add(spoilerGroup);
  registerExplode(spoilerGroup, new THREE.Vector3(0, 0.74, -0.44));
  root.add(frontTrimGroup);
  registerExplode(frontTrimGroup, new THREE.Vector3(0, 0.02, 0.62));
  root.add(rearTrimGroup);
  registerExplode(rearTrimGroup, new THREE.Vector3(0, 0.02, -0.62));
  root.add(exhaustGroup);

  // ------------------------------------------------------------------
  // 11. SYMMETRIC CONCAVE MULTI-SPOKE WHEELS & RECESSED BREMBO CALIPERS
  // ------------------------------------------------------------------
  const wheelColorOverride = g.wheel_color_override ? new THREE.Color(g.wheel_color_override) : null;
  const wheelPositions = [
    { x: halfW - wheelW * 0.42, z: zFront, side: 1, front: true },
    { x: -(halfW - wheelW * 0.42), z: zFront, side: -1, front: true },
    { x: halfW - wheelW * 0.42, z: zRear, side: 1, front: false },
    { x: -(halfW - wheelW * 0.42), z: zRear, side: -1, front: false },
  ];

  const calShape = new THREE.Shape();
  const cInner = wheelR * 0.36;
  const cOuter = wheelR * 0.58;
  calShape.absarc(0, 0, cOuter, -0.44, 0.44, false);
  calShape.absarc(0, 0, cInner, 0.44, -0.44, true);
  calShape.closePath();
  const caliperGeo = new THREE.ExtrudeGeometry(calShape, {
    depth: 0.058,
    bevelEnabled: true,
    bevelThickness: 0.007,
    bevelSize: 0.005,
    bevelSegments: 2,
    curveSegments: 14,
  });
  caliperGeo.translate(0, 0, -0.029);
  caliperGeo.rotateY(Math.PI / 2);

  for (const wp of wheelPositions) {
    const steerGroup = new THREE.Group();
    steerGroup.position.set(wp.x, wheelR, wp.z);

    const spinGroup = new THREE.Group();
    const { outerGroup, rotorMesh } = buildWheelMesh(
      wheelR,
      wheelW,
      g.spoke_style,
      caliperMat,
      chromeMat,
      trimMat,
      paintMat,
      tex,
      wp.side,
      false,
      wheelColorOverride
    );
    spinGroup.add(outerGroup);
    if (rotorMesh) spinGroup.add(rotorMesh);

    if (wp.side > 0) rightCutawayMeshes.push(outerGroup);
    registerExplode(outerGroup, new THREE.Vector3(wp.side * 0.62, 0, 0));

    const caliper = new THREE.Mesh(caliperGeo, caliperMat);
    caliper.position.set(wp.side * (wheelW * 0.06), 0, 0);
    caliper.rotation.x = wp.front ? 0.42 : -0.42;
    steerGroup.add(caliper);

    steerGroup.add(spinGroup);
    root.add(steerGroup);

    spinGroups.push(spinGroup);
    if (wp.front) frontSteerGroups.push(steerGroup);
  }

  root.userData = {
    paintMat,
    paintRightMat,
    bodyMaterials,
    shellMaterials,
    rightCutawayMeshes,
    explodeTargets,
    wireframeTargets,
    doors,
    popups,
    hoodPivot: frontHoodPivot,
    frontClamshell,
    rearDeckPivot: isPickup ? null : rearDeckPivot,
    autopsy,
    wheels: { spinGroups, frontSteerGroups },
    headlightLights,
    headlightMat,
    drlMat,
    taillightMat,
    amberMat,
    bounds: { length: L, width: W, height: H },
  };

  return root;
}

/**
 * Builds a properly-handed left/right wheel assembly (`side = -1 | +1`) so BOTH
 * left and right wheels dish cleanly CONCAVE INWARD without flipped Euler skew!
 */
function buildWheelMesh(
  wheelR,
  wheelW,
  spokeStyle,
  caliperMat,
  chromeMat,
  trimMat,
  paintMat,
  tex,
  side = 1,
  isSpare = false,
  alloyColorOverride = null
) {
  const wheelGroup = new THREE.Group();

  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x14171c,
    bumpMap: tex.tireBump,
    bumpScale: 0.010,
    roughness: 0.80,
    metalness: 0.05,
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: alloyColorOverride || (spokeStyle === 'wire_classic' ? 0xf1f5f9 : 0xd4dbe5),
    roughness: spokeStyle === 'wire_classic' ? 0.10 : 0.16,
    metalness: 0.94,
  });

  const darkAlloyMat = new THREE.MeshStandardMaterial({
    color: alloyColorOverride || 0x262c37,
    roughness: 0.22,
    metalness: 0.86,
  });

  const rimR = wheelR * (spokeStyle === 'offroad_beadlock' ? 0.56 : 0.72);
  const hw = wheelW / 2;

  const tirePts = [
    new THREE.Vector2(rimR * 0.96, -hw * 0.90),
    new THREE.Vector2(wheelR * 0.92, -hw * 0.99),
    new THREE.Vector2(wheelR, -hw * 0.86),
    new THREE.Vector2(wheelR, hw * 0.86),
    new THREE.Vector2(wheelR * 0.92, hw * 0.99),
    new THREE.Vector2(rimR * 0.96, hw * 0.90),
  ];
  const tireGeo = new THREE.LatheGeometry(tirePts, 36);
  tireGeo.rotateZ(-Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, rubberMat);
  tire.castShadow = true;
  tire.receiveShadow = true;
  wheelGroup.add(tire);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(rimR, rimR, wheelW * 0.86, 32, 1, true), rimMat);
  barrel.rotation.z = Math.PI / 2;
  wheelGroup.add(barrel);

  const lip = new THREE.Mesh(new THREE.TorusGeometry(rimR * 0.99, 0.015, 12, 32), rimMat);
  lip.rotation.y = Math.PI / 2;
  lip.position.x = side * hw * 0.82;
  wheelGroup.add(lip);

  let rotorMesh = null;
  if (!isSpare) {
    const rotorMat = new THREE.MeshStandardMaterial({
      map: tex.rotorMap,
      bumpMap: tex.rotorBump,
      bumpScale: 0.008,
      roughness: 0.26,
      metalness: 0.90,
    });
    rotorMesh = new THREE.Mesh(new THREE.CylinderGeometry(rimR * 0.78, rimR * 0.78, 0.024, 30), rotorMat);
    rotorMesh.rotation.z = Math.PI / 2;
    rotorMesh.position.x = side * hw * 0.06;
  }

  const hubX = side * hw * (spokeStyle === 'deep_dish' ? 0.30 : 0.62);
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(rimR * 0.22, rimR * 0.24, 0.042, 20),
    spokeStyle === 'wire_classic' ? chromeMat : darkAlloyMat
  );
  hub.rotation.z = Math.PI / 2;
  hub.position.x = hubX;
  wheelGroup.add(hub);

  const centerCap = new THREE.Mesh(new THREE.CylinderGeometry(rimR * 0.095, rimR * 0.105, 0.050, 6), caliperMat);
  centerCap.rotation.z = Math.PI / 2;
  centerCap.position.x = hubX + side * 0.01;
  wheelGroup.add(centerCap);

  for (let lb = 0; lb < 5; lb++) {
    const la = (lb * Math.PI * 2) / 5;
    const lug = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.022, 6), chromeMat);
    lug.rotation.z = Math.PI / 2;
    lug.position.set(hubX + side * 0.016, Math.cos(la) * rimR * 0.15, Math.sin(la) * rimR * 0.15);
    wheelGroup.add(lug);
  }

  const faceMat =
    spokeStyle === 'aero_disc' || spokeStyle === 'multi_mesh' || spokeStyle === 'offroad_beadlock'
      ? darkAlloyMat
      : rimMat;

  const makeTaperedSpoke = (wBase, wTip, len, thick) => {
    const sh = new THREE.Shape();
    sh.moveTo(-wBase / 2, 0);
    sh.lineTo(wBase / 2, 0);
    sh.lineTo(wTip / 2, len);
    sh.lineTo(-wTip / 2, len);
    sh.closePath();
    const gSp = new THREE.ExtrudeGeometry(sh, {
      depth: thick,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.003,
      bevelSegments: 1,
    });
    gSp.translate(0, 0, -thick / 2);
    gSp.rotateY(Math.PI / 2);
    return gSp;
  };

  const addSpoke = (angle, width, thickness = 0.020, offsetAngle = 0) => {
    const len = rimR * 0.80;
    const spGeo = makeTaperedSpoke(width * 1.15, width * 0.72, len, thickness);
    const radialGrp = new THREE.Group();
    radialGrp.rotation.x = angle + offsetAngle;
    const spoke = new THREE.Mesh(spGeo, faceMat);
    spoke.position.set(hubX + side * 0.004, rimR * 0.16, 0);
    // Dish spokes CONCAVE INWARD on left (+0.11 rad) vs right (-0.11 rad) symmetrically!
    spoke.rotation.z = side > 0 ? -0.11 : 0.11;
    radialGrp.add(spoke);
    wheelGroup.add(radialGrp);
  };

  if (spokeStyle === 'aero_disc') {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(rimR * 0.94, rimR * 0.94, 0.022, 30), darkAlloyMat);
    disc.rotation.z = Math.PI / 2;
    disc.position.x = side * hw * 0.70;
    wheelGroup.add(disc);
    for (let i = 0; i < 6; i++) addSpoke((i * Math.PI * 2) / 6, 0.026, 0.024);
  } else if (spokeStyle === 'classic_disc') {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(rimR * 0.62, rimR * 0.68, 0.036, 24), paintMat);
    cap.rotation.z = Math.PI / 2;
    cap.position.x = side * hw * 0.72;
    wheelGroup.add(cap);
  } else if (spokeStyle === 'wire_classic') {
    for (let i = 0; i < 16; i++) {
      addSpoke((i * Math.PI * 2) / 16, 0.007, 0.010, 0.22);
      addSpoke((i * Math.PI * 2) / 16, 0.007, 0.010, -0.22);
    }
  } else if (spokeStyle === 'twin_5') {
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      addSpoke(a, 0.021, 0.019, 0.13);
      addSpoke(a, 0.021, 0.019, -0.13);
    }
  } else if (spokeStyle === 'multi_mesh') {
    for (let i = 0; i < 10; i++) addSpoke((i * Math.PI * 2) / 10, 0.017, 0.018);
  } else if (spokeStyle === 'offroad_beadlock') {
    for (let i = 0; i < 6; i++) addSpoke((i * Math.PI * 2) / 6, 0.038, 0.024);
    const bead = new THREE.Mesh(new THREE.TorusGeometry(rimR * 0.92, 0.017, 8, 24), rimMat);
    bead.rotation.y = Math.PI / 2;
    bead.position.x = side * hw * 0.80;
    wheelGroup.add(bead);
  } else {
    for (let i = 0; i < 5; i++) addSpoke((i * Math.PI * 2) / 5, 0.040, 0.022);
  }

  return { outerGroup: wheelGroup, rotorMesh };
}
