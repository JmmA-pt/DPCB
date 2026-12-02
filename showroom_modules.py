"""Bundled 3D geometry, car design DNA, autopsy cutaway, SVG blueprint, and UI logic."""

from __future__ import annotations

MESH_KIT_JS = r"""
const MeshKitMod = (function () {
/**
 * Creates a chamfered/beveled box BufferGeometry (no razor-sharp edges).
 * Uses ExtrudeGeometry with rounded bevels centered on origin.
 */
function createBevelBoxGeo(w, h, d, bevel = null) {
  const b = bevel !== null ? bevel : Math.min(w, h, d) * 0.10;
  const maxB = Math.min(w, h, d) * 0.34;
  const bv = Math.max(0.001, Math.min(b, maxB));
  const iw = Math.max(0.002, w - bv * 2);
  const ih = Math.max(0.002, h - bv * 2);
  const id = Math.max(0.002, d - bv * 2);

  const shape = new THREE.Shape();
  shape.moveTo(-iw / 2, -ih / 2);
  shape.lineTo(iw / 2, -ih / 2);
  shape.lineTo(iw / 2, ih / 2);
  shape.lineTo(-iw / 2, ih / 2);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: id,
    bevelEnabled: true,
    bevelThickness: bv,
    bevelSize: bv,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -id / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates an involute-style toothed gear BufferGeometry along the X axle.
 */
function createGearGeo(teeth = 18, rRoot = 0.08, rTip = 0.10, thick = 0.04) {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [
      [a + step * 0.00, rRoot],
      [a + step * 0.20, rTip],
      [a + step * 0.50, rTip],
      [a + step * 0.72, rRoot],
    ];
    for (let k = 0; k < pts.length; k++) {
      const px = Math.cos(pts[k][0]) * pts[k][1];
      const py = Math.sin(pts[k][0]) * pts[k][1];
      if (i === 0 && k === 0) shape.moveTo(px, py);
      else shape.lineTo(px, py);
    }
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thick,
    bevelEnabled: true,
    bevelThickness: Math.min(0.004, thick * 0.12),
    bevelSize: Math.min(0.004, rTip * 0.04),
    bevelSegments: 1,
  });
  geo.translate(0, 0, -thick / 2);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates an eccentric camshaft lobe BufferGeometry oriented along the X axis.
 */
function createCamLobeGeo(width = 0.028, baseR = 0.022, lift = 0.016, segs = 24) {
  const shape = new THREE.Shape();
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const r = baseR + lift * Math.pow(Math.max(0, Math.cos(a)), 2.2);
    const x = Math.sin(a) * r;
    const y = Math.cos(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: 0.002,
    bevelSize: 0.002,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -width / 2);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a contoured crankshaft counterweight web oriented along the X axis.
 */
function createCrankWebGeo(crankR = 0.06, thick = 0.022, segs = 28) {
  const shape = new THREE.Shape();
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const dPin = Math.abs(Math.atan2(Math.sin(a), Math.cos(a)));
    const dCw = Math.abs(Math.atan2(Math.sin(a - Math.PI), Math.cos(a - Math.PI)));
    let r = crankR * 0.44;
    if (dPin < 0.38) {
      r = crankR * (1.22 - dPin * 1.1);
    } else if (dCw < 1.22) {
      const u = dCw / 1.22;
      r = crankR * (0.45 + 0.85 * Math.pow(Math.cos(u * Math.PI * 0.5), 0.55));
    }
    const x = Math.sin(a) * r;
    const y = Math.cos(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thick,
    bevelEnabled: true,
    bevelThickness: 0.002,
    bevelSize: 0.002,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -thick / 2);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a multi-blade turbocharger compressor wheel / cooling fan impeller oriented on Z.
 */
function createImpellerGroup(radius = 0.045, blades = 7, hubMat, bladeMat) {
  const grp = new THREE.Group();
  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(radius * 0.28, radius * 0.75, 14),
    hubMat
  );
  nose.rotation.x = Math.PI / 2;
  nose.position.z = radius * 0.20;
  grp.add(nose);

  const backDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.96, radius * 0.96, radius * 0.14, 18),
    hubMat
  );
  backDisc.rotation.x = Math.PI / 2;
  backDisc.position.z = -radius * 0.16;
  grp.add(backDisc);

  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(radius * 0.20, 0);
  bladeShape.lineTo(radius * 0.96, 0);
  bladeShape.lineTo(radius * 0.92, radius * 0.34);
  bladeShape.quadraticCurveTo(radius * 0.55, radius * 0.42, radius * 0.22, radius * 0.48);
  bladeShape.closePath();
  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
    depth: Math.max(0.002, radius * 0.05),
    bevelEnabled: false,
  });
  bladeGeo.translate(0, -radius * 0.14, -radius * 0.025);

  for (let b = 0; b < blades; b++) {
    const mesh = new THREE.Mesh(bladeGeo, bladeMat);
    const a = (b / blades) * Math.PI * 2;
    mesh.rotation.z = a;
    mesh.rotation.x = Math.PI / 2;
    mesh.rotation.y = 0.34;
    grp.add(mesh);
  }
  return grp;
}

/**
 * Creates an epitrochoid Wankel rotary housing centered on origin, oriented along X.
 */
function createWankelHousingGeo(rotorR = 0.12, width = 0.065, segs = 48) {
  const shape = new THREE.Shape();
  const R = rotorR * 1.12;
  const ecc = rotorR * 0.17;
  for (let i = 0; i <= segs; i++) {
    const t = (i / segs) * Math.PI * 2;
    const x = R * Math.sin(t) + ecc * Math.sin(3 * t);
    const y = R * Math.cos(t) + ecc * Math.cos(3 * t);
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  const Ri = R * 0.84;
  const ei = ecc * 0.94;
  for (let i = segs; i >= 0; i--) {
    const t = (i / segs) * Math.PI * 2;
    const x = Ri * Math.sin(t) + ei * Math.sin(3 * t);
    const y = Ri * Math.cos(t) + ei * Math.cos(3 * t);
    if (i === segs) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -width / 2);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a Reuleaux-triangle Wankel rotor oriented along X.
 */
function createWankelRotorGeo(rotorR = 0.095, width = 0.056) {
  const shape = new THREE.Shape();
  const segs = 36;
  for (let i = 0; i <= segs; i++) {
    const t = (i / segs) * Math.PI * 2;
    const r = rotorR * (0.78 + 0.19 * Math.cos(3 * t));
    const x = Math.sin(t) * r;
    const y = Math.cos(t) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -width / 2);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a tight helical coil spring along local +Y from y=0 to y=length.
 */
function createHelixSpringGeo(turns = 5, coilR = 0.028, wireR = 0.005, length = 0.16) {
  const pts = [];
  const steps = Math.max(24, turns * 12);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * coilR, t * length, Math.sin(a) * coilR));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, steps, wireR, 7, false);
}

/**
 * Creates a realistic cambered aerodynamic airfoil wing geometry spanning along X.
 */
function createAirfoilWingGeo(span = 1.6, chord = 0.24, thickness = 0.032) {
  const shape = new THREE.Shape();
  const c2 = chord / 2;
  // NACA-inspired cambered inverted airfoil (downforce profile)
  shape.moveTo(-c2, 0.0);
  shape.bezierCurveTo(-c2 * 0.7, thickness * 0.55, c2 * 0.2, thickness * 0.45, c2, thickness * 0.18);
  shape.lineTo(c2, thickness * 0.04);
  shape.bezierCurveTo(c2 * 0.25, -thickness * 0.65, -c2 * 0.65, -thickness * 0.70, -c2, 0.0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: span,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -span / 2);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a smooth Catmull-Rom tube with optional silicone couplers and metallic clamps.
 */
function createCoupledPipeGroup(points, radius, pipeMat, couplerIndices = [], couplerMat = null, clampMat = null) {
  const grp = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3(points.map((p) => (p.isVector3 ? p : new THREE.Vector3(p[0], p[1], p[2]))));
  const segs = Math.max(12, points.length * 7);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, radius, 10, false), pipeMat);
  grp.add(tube);

  if (couplerIndices.length && couplerMat) {
    for (const idx of couplerIndices) {
      const t = Math.max(0.08, Math.min(0.92, (idx + 0.5) / Math.max(1, points.length - 1)));
      const pos = curve.getPointAt(t);
      const tan = curve.getTangentAt(t).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);

      const coupler = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.24, radius * 1.24, radius * 3.4, 12),
        couplerMat
      );
      coupler.position.copy(pos);
      coupler.quaternion.copy(quat);
      grp.add(coupler);

      if (clampMat) {
        for (const off of [-radius * 1.35, radius * 1.35]) {
          const clampRing = new THREE.Mesh(
            new THREE.CylinderGeometry(radius * 1.31, radius * 1.31, radius * 0.42, 12),
            clampMat
          );
          clampRing.position.copy(pos).addScaledVector(tan, off);
          clampRing.quaternion.copy(quat);
          grp.add(clampRing);
        }
      }
    }
  }
  return grp;
}
  return { createBevelBoxGeo, createGearGeo, createCamLobeGeo, createCrankWebGeo, createImpellerGroup, createWankelHousingGeo, createWankelRotorGeo, createHelixSpringGeo, createAirfoilWingGeo, createCoupledPipeGroup };
})();
const { createBevelBoxGeo, createGearGeo, createCamLobeGeo, createCrankWebGeo, createImpellerGroup, createWankelHousingGeo, createWankelRotorGeo, createHelixSpringGeo, createAirfoilWingGeo, createCoupledPipeGroup } = MeshKitMod;
"""

CAR_DESIGN_DNA_JS = r"""
const getCarDesignDNA = (function () {
/**
 * Per-Model Real-World Sculptural Design DNA Registry
 * Maps each of the 58 database models + body-style fallbacks to exact
 * aerodynamic proportions, fender crowns, crease sharpness, wheel-arch types,
 * cabin profiles, engine showcase louvers, and unmistakable signature cues.
 */

const ARCHETYPE_DEFAULTS = {
  hypercar_aero: {
    archetype: 'hyper_teardrop',
    noseTaper: 0.72,
    tailTaper: 0.78,
    noseDrop: 0.36,
    fenderCrown: 0.045,
    hoodCenterDip: -0.042,
    waistPinch: 0.068,
    rearHaunch: 0.058,
    beltSharpness: 0.38,
    flareStrength: 0.042,
    archStyle: 'round',
    windshieldCurve: 0.92,
    engineDeckStyle: 'glass_v12',
    mirrorStyle: 'stalk_aero',
    chromeBumpers: false,
    signatures: ['splitter_diveplanes'],
  },
  wedge_supercar: {
    archetype: 'wedge_sharp',
    noseTaper: 0.74,
    tailTaper: 0.84,
    noseDrop: 0.35,
    fenderCrown: 0.025,
    hoodCenterDip: -0.020,
    waistPinch: 0.048,
    rearHaunch: 0.044,
    beltSharpness: 0.88,
    flareStrength: 0.046,
    archStyle: 'trapezoid',
    windshieldCurve: 0.55,
    engineDeckStyle: 'louvered_slats',
    mirrorStyle: 'stalk_aero',
    chromeBumpers: false,
    signatures: ['wedge_strakes'],
  },
  porsche_gt: {
    archetype: 'porsche_911',
    noseTaper: 0.78,
    tailTaper: 0.80,
    noseDrop: 0.50,
    fenderCrown: 0.064,
    hoodCenterDip: -0.036,
    waistPinch: 0.058,
    rearHaunch: 0.082,
    beltSharpness: 0.14,
    flareStrength: 0.044,
    archStyle: 'round',
    windshieldCurve: 0.74,
    engineDeckStyle: 'closed',
    mirrorStyle: 'stalk_aero',
    chromeBumpers: false,
    signatures: ['porsche_torpedo_fenders'],
  },
  front_gt: {
    archetype: 'gt_longnose',
    noseTaper: 0.78,
    tailTaper: 0.81,
    noseDrop: 0.54,
    fenderCrown: 0.034,
    hoodCenterDip: 0.022,
    waistPinch: 0.052,
    rearHaunch: 0.062,
    beltSharpness: 0.28,
    flareStrength: 0.038,
    archStyle: 'round',
    windshieldCurve: 0.70,
    engineDeckStyle: 'closed',
    mirrorStyle: 'stalk_aero',
    chromeBumpers: false,
    signatures: [],
  },
  jdm_coupe: {
    archetype: 'sedan_threebox',
    noseTaper: 0.86,
    tailTaper: 0.88,
    noseDrop: 0.64,
    fenderCrown: 0.014,
    hoodCenterDip: 0.018,
    waistPinch: 0.024,
    rearHaunch: 0.042,
    beltSharpness: 0.64,
    flareStrength: 0.052,
    archStyle: 'round',
    windshieldCurve: 0.48,
    engineDeckStyle: 'closed',
    mirrorStyle: 'stalk_aero',
    chromeBumpers: false,
    signatures: ['fmic_core'],
  },
  muscle_coupe: {
    archetype: 'muscle_box',
    noseTaper: 0.90,
    tailTaper: 0.90,
    noseDrop: 0.76,
    fenderCrown: 0.018,
    hoodCenterDip: 0.036,
    waistPinch: 0.032,
    rearHaunch: 0.054,
    beltSharpness: 0.70,
    flareStrength: 0.036,
    archStyle: 'round',
    windshieldCurve: 0.42,
    engineDeckStyle: 'closed',
    mirrorStyle: 'stalk_aero',
    chromeBumpers: false,
    signatures: [],
  },
  classic_gt: {
    archetype: 'gt_longnose',
    noseTaper: 0.74,
    tailTaper: 0.72,
    noseDrop: 0.62,
    fenderCrown: 0.062,
    hoodCenterDip: 0.028,
    waistPinch: 0.054,
    rearHaunch: 0.068,
    beltSharpness: 0.08,
    flareStrength: 0.038,
    archStyle: 'round',
    windshieldCurve: 0.66,
    engineDeckStyle: 'closed',
    mirrorStyle: 'fender_classic',
    chromeBumpers: true,
    signatures: ['chrome_bumpers'],
  },
  classic_roadster: {
    archetype: 'roadster_open',
    noseTaper: 0.76,
    tailTaper: 0.74,
    noseDrop: 0.68,
    fenderCrown: 0.064,
    hoodCenterDip: 0.030,
    waistPinch: 0.062,
    rearHaunch: 0.084,
    beltSharpness: 0.06,
    flareStrength: 0.072,
    archStyle: 'round',
    windshieldCurve: 0.50,
    engineDeckStyle: 'closed',
    mirrorStyle: 'fender_classic',
    chromeBumpers: true,
    signatures: ['cobra_rollhoops', 'cobra_sidepipes'],
  },
  sedan_sport: {
    archetype: 'sedan_threebox',
    noseTaper: 0.86,
    tailTaper: 0.87,
    noseDrop: 0.66,
    fenderCrown: 0.012,
    hoodCenterDip: 0.020,
    waistPinch: 0.022,
    rearHaunch: 0.036,
    beltSharpness: 0.62,
    flareStrength: 0.044,
    archStyle: 'round',
    windshieldCurve: 0.56,
    engineDeckStyle: 'closed',
    mirrorStyle: 'stalk_aero',
    chromeBumpers: false,
    signatures: [],
  },
  hot_hatch: {
    archetype: 'hatch_box',
    noseTaper: 0.87,
    tailTaper: 0.90,
    noseDrop: 0.70,
    fenderCrown: 0.010,
    hoodCenterDip: 0.012,
    waistPinch: 0.016,
    rearHaunch: 0.032,
    beltSharpness: 0.76,
    flareStrength: 0.056,
    archStyle: 'box_flare',
    windshieldCurve: 0.42,
    engineDeckStyle: 'closed',
    mirrorStyle: 'stalk_aero',
    chromeBumpers: false,
    signatures: [],
  },
  suv_sport: {
    archetype: 'suv_coupe',
    noseTaper: 0.84,
    tailTaper: 0.86,
    noseDrop: 0.66,
    fenderCrown: 0.018,
    hoodCenterDip: 0.024,
    waistPinch: 0.026,
    rearHaunch: 0.040,
    beltSharpness: 0.82,
    flareStrength: 0.046,
    archStyle: 'trapezoid',
    windshieldCurve: 0.58,
    engineDeckStyle: 'closed',
    mirrorStyle: 'suv_square',
    chromeBumpers: false,
    signatures: [],
  },
  suv_boxy: {
    archetype: 'suv_utility',
    noseTaper: 0.95,
    tailTaper: 0.96,
    noseDrop: 0.92,
    fenderCrown: 0.008,
    hoodCenterDip: 0.006,
    waistPinch: 0.0,
    rearHaunch: 0.0,
    beltSharpness: 0.94,
    flareStrength: 0.072,
    archStyle: 'trapezoid',
    windshieldCurve: 0.14,
    engineDeckStyle: 'closed',
    mirrorStyle: 'suv_square',
    chromeBumpers: false,
    signatures: ['suv_running_boards'],
  },
  pickup: {
    archetype: 'pickup_truck',
    noseTaper: 0.93,
    tailTaper: 0.95,
    noseDrop: 0.88,
    fenderCrown: 0.016,
    hoodCenterDip: 0.034,
    waistPinch: 0.008,
    rearHaunch: 0.010,
    beltSharpness: 0.84,
    flareStrength: 0.088,
    archStyle: 'trapezoid',
    windshieldCurve: 0.34,
    engineDeckStyle: 'closed',
    mirrorStyle: 'suv_square',
    chromeBumpers: false,
    signatures: ['suv_running_boards', 'raptor_marker_trio', 'raptor_wide_flares'],
  },
  cyber_wedge: {
    archetype: 'cyber_origami',
    noseTaper: 0.92,
    tailTaper: 0.94,
    noseDrop: 0.84,
    fenderCrown: 0.0,
    hoodCenterDip: 0.0,
    waistPinch: 0.0,
    rearHaunch: 0.0,
    beltSharpness: 1.0,
    flareStrength: 0.045,
    archStyle: 'trapezoid',
    windshieldCurve: 0.02,
    engineDeckStyle: 'closed',
    mirrorStyle: 'suv_square',
    chromeBumpers: false,
    signatures: [],
  },
  wagon_estate: {
    archetype: 'wagon_estate',
    noseTaper: 0.85,
    tailTaper: 0.90,
    noseDrop: 0.64,
    fenderCrown: 0.014,
    hoodCenterDip: 0.018,
    waistPinch: 0.020,
    rearHaunch: 0.036,
    beltSharpness: 0.68,
    flareStrength: 0.044,
    archStyle: 'round',
    windshieldCurve: 0.56,
    engineDeckStyle: 'closed',
    mirrorStyle: 'stalk_aero',
    chromeBumpers: false,
    signatures: [],
  },
  van_passenger: {
    archetype: 'van_passenger',
    noseTaper: 0.92,
    tailTaper: 0.95,
    noseDrop: 0.82,
    fenderCrown: 0.008,
    hoodCenterDip: 0.010,
    waistPinch: 0.0,
    rearHaunch: 0.0,
    beltSharpness: 0.78,
    flareStrength: 0.034,
    archStyle: 'round',
    windshieldCurve: 0.28,
    engineDeckStyle: 'closed',
    mirrorStyle: 'suv_square',
    chromeBumpers: false,
    signatures: [],
  },
  van_cargo: {
    archetype: 'van_cargo',
    noseTaper: 0.93,
    tailTaper: 0.97,
    noseDrop: 0.88,
    fenderCrown: 0.006,
    hoodCenterDip: 0.006,
    waistPinch: 0.0,
    rearHaunch: 0.0,
    beltSharpness: 0.88,
    flareStrength: 0.030,
    archStyle: 'trapezoid',
    windshieldCurve: 0.16,
    engineDeckStyle: 'closed',
    mirrorStyle: 'suv_square',
    chromeBumpers: false,
    signatures: [],
  },
};

const CAR_DNA_OVERRIDES = {};

function getCarDesignDNA(car) {
  const style = car?.geometry?.body_style || 'wedge_supercar';
  const base = ARCHETYPE_DEFAULTS[style] || ARCHETYPE_DEFAULTS.wedge_supercar;
  const ov = CAR_DNA_OVERRIDES[car?.id] || {};
  return {
    ...base,
    ...ov,
    signatures: ov.signatures !== undefined ? ov.signatures : base.signatures,
  };
}
  return getCarDesignDNA;
})();
"""

CAR_BUILDER_JS = r"""
const CarBuilderMod = (function () {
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
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function applyPaintFinish(material, hexColor, finish) {
  material.color.set(hexColor);
  material.iridescence = 0;
  switch (finish) {
    case 'matte':
      material.metalness = 0.22;
      material.roughness = 0.56;
      material.clearcoat = 0.14;
      material.clearcoatRoughness = 0.50;
      break;
    case 'pearl':
      material.metalness = 0.34;
      material.roughness = 0.17;
      material.clearcoat = 0.96;
      material.clearcoatRoughness = 0.045;
      material.iridescence = 0.20;
      material.iridescenceIOR = 1.38;
      break;
    case 'stainless':
      material.metalness = 0.88;
      material.roughness = 0.20;
      material.clearcoat = 0.28;
      material.clearcoatRoughness = 0.18;
      break;
    case 'solid':
      material.metalness = 0.10;
      material.roughness = 0.14;
      material.clearcoat = 0.96;
      material.clearcoatRoughness = 0.04;
      break;
    case 'metallic':
    default:
      material.metalness = 0.56;
      material.roughness = 0.19;
      material.clearcoat = 0.96;
      material.clearcoatRoughness = 0.045;
      break;
  }
  DkmRealism.setMaterialMode(material, (finish === 'solid' || finish === 'matte') ? 'solid_paint' : 'paint');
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

  const isVan =
    dna.archetype === 'van_cargo' ||
    dna.archetype === 'van_passenger' ||
    g.roof_type === 'van_cargo' ||
    g.roof_type === 'van_passenger';
  const isBoxy = dna.archetype === 'suv_utility' || dna.archetype === 'pickup_truck' || isVan;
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
    const windSlope = isVan ? 0.085 : isBoxy ? 0.065 : isMidArch ? 0.16 : 0.13;
    const windEnd = cabStart - windSlope;
    const isHatchLike =
      g.roof_type === 'hatch' ||
      g.roof_type === 'suv_box' ||
      g.roof_type === 'wagon' ||
      isVan;
    const isContinuousFastback =
      g.roof_type === 'fastback' || dna.archetype === 'porsche_911' || g.body_style === 'porsche_gt';

    const glassStartU = cabStart + 0.015;
    const glassEndU = isContinuousFastback
      ? Math.max(0.05, cabEnd - 0.07)
      : Math.max(0.03, cabEnd - (isHatchLike ? 0.025 : 0.02));
    const rearGlassStart = cabEnd + (isVan ? 0.045 : isHatchLike ? 0.04 : isContinuousFastback ? 0.15 : 0.10);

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
        const dropTarget = isVan ? lerp(H, upperY, 0.22) : isHatchLike ? lerp(H, upperY, 0.42) : upperY;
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
function buildCarModel(car, overrides = {}) {
  const g = car.geometry;
  const dna = getCarDesignDNA(car);
  const tex = getAutomotiveTextures();
  const root = new THREE.Group();
  root.name = `car-${car.id}`;

  const colorHex = overrides.color || car.default_color;
  const finish = overrides.finish || car.paint_finish || 'metallic';
  const isCyber = dna.archetype === 'cyber_origami';
  const isClassic = dna.chromeBumpers || g.body_style === 'classic_gt' || g.body_style === 'classic_roadster';
  const isVan =
    dna.archetype === 'van_cargo' ||
    dna.archetype === 'van_passenger' ||
    g.roof_type === 'van_cargo' ||
    g.roof_type === 'van_passenger';
  const isCargoVan = g.roof_type === 'van_cargo' || dna.archetype === 'van_cargo';
  const isBoxy = dna.archetype === 'suv_utility' || dna.archetype === 'pickup_truck' || isVan;
  const isPickup = dna.archetype === 'pickup_truck';

  const paintMat = new THREE.MeshPhysicalMaterial({
    flatShading: isCyber,
    side: THREE.DoubleSide,
  });
  applyPaintFinish(paintMat, colorHex, finish);

  const paintRightMat = new THREE.MeshPhysicalMaterial({
    flatShading: isCyber,
    side: THREE.DoubleSide,
  });
  applyPaintFinish(paintRightMat, colorHex, finish);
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

  const trimMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0x13161e,
    roughness: 0.40,
    metalness: 0.36,
  }), 'trim');

  const grilleMeshMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0x1e2430,
    map: tex.grilleMap,
    bumpMap: tex.grilleBump,
    bumpScale: 0.018,
    roughness: 0.36,
    metalness: 0.66,
  }), 'cast');

  const carbonMat = DkmRealism.enhanceMaterial(new THREE.MeshPhysicalMaterial({
    color: 0x1b2029,
    map: tex.carbonMap,
    bumpMap: tex.carbonBump,
    bumpScale: 0.006,
    roughness: 0.17,
    metalness: 0.46,
    clearcoat: 0.98,
    clearcoatRoughness: 0.05,
  }), 'carbon');

  const chromeMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.07,
    metalness: 0.97,
  }), 'chrome');

  const goldBronzeMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0xc9a252,
    roughness: 0.22,
    metalness: 0.90,
  }), 'cnc');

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

  const interiorMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: new THREE.Color(car.interior_color || '#22242a'),
    bumpMap: tex.leatherBump,
    bumpScale: 0.005,
    roughness: 0.58,
    metalness: 0.08,
  }), 'cast', { rimBoost: 0.35 });

  const dashMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0x151820,
    roughness: 0.54,
    metalness: 0.20,
  }), 'trim', { rimBoost: 0.35 });

  const caliperMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: new THREE.Color(car.caliper_color || '#dc2626'),
    roughness: 0.18,
    metalness: 0.68,
  }), 'solid_paint', { rimBoost: 0.95 });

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

    if (side > 0) {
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

      const scuffPlate = new THREE.Mesh(
        createBevelBoxGeo(0.044, 0.008, sillLen * 0.68, 0.002),
        chromeMat
      );
      scuffPlate.position.set(side * (midP.halfW - 0.068), ride + 0.108, sillZ);
      flankGroup.add(scuffPlate);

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

      if (doorType === 'gullwing') {
        const winH = Math.max(0.14, (H - doorMidBelt) * 0.66);
        const winLen = Math.min((doorFrontZ - doorRearZ) * 0.56, Math.max(0.42, (zCabFront - zCabRear) * 0.56));
        const winGlass = new THREE.Mesh(
          createBevelBoxGeo(0.014, winH, winLen, 0.004),
          glassMat
        );
        winGlass.position.set(
          side * (midP.halfW * lerp(0.87, g.cabin_width_ratio, 0.45)) - hingeX,
          doorMidBelt + winH * 0.44 - hingeY,
          cabCenterZ - hingeZ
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

      // Flush mirror mounting anchored at A-pillar sail (or classic fender)
      const isModernAero = !isClassic && !isBoxy && zCabFront > doorRearZ + 0.12;
      const mirrorZ = dna.mirrorStyle === 'fender_classic'
        ? zFront + 0.14
        : isModernAero
          ? Math.min(doorFrontZ - 0.08, zCabFront - 0.04)
          : doorFrontZ - 0.10;
      const mirrorP = evaluateCarProfile((mirrorZ - zMin) / L, g, dna);
      const mirror = createAeroMirror(
        side,
        dna.signatures.includes('nevera_cravat_blade') ? trimMat : sidePaint,
        isCyber ? trimMat : carbonMat,
        chromeMat,
        trimMat,
        dna
      );
      if (dna.mirrorStyle === 'fender_classic') {
        mirror.position.set(side * (mirrorP.halfW * 0.82), mirrorP.fenderTopY + 0.018, mirrorZ);
        flankGroup.add(mirror);
      } else {
        mirror.position.set(side * (mirrorP.halfW * 0.90) - hingeX, mirrorP.upperY + 0.030 - hingeY, mirrorZ - hingeZ);
        doorPivot.add(mirror);
      }

      // Signature Sculptural Flank Architecture!
      if (dna.signatures.includes('nevera_cravat_blade')) {
        // 1. Carbon vertical aero exit blade directly trailing front wheel arch
        const fBladeZ = zFront - archR - 0.035;
        const fBp = evaluateCarProfile((fBladeZ - zMin) / L, g, dna);
        const fBladeH = fBp.upperY - rockerTopY - 0.02;
        const fBlade = registerMesh(
          new THREE.Mesh(createBevelBoxGeo(0.034, fBladeH, 0.14, 0.008), carbonMat),
          false
        );
        fBlade.position.set(side * (fBp.flaredHalfW * 0.992), rockerTopY + fBladeH * 0.50, fBladeZ);
        fBlade.rotation.x = -0.14;
        flankGroup.add(fBlade);

        // 2. Iconic Rimac "Cravat" triangular carbon side intake ahead of rear arch
        const cravShape = new THREE.Shape();
        cravShape.moveTo(0.46, -0.02);
        cravShape.lineTo(0.0, 0.14);
        cravShape.lineTo(0.0, -0.15);
        cravShape.closePath();
        const cravGeo = new THREE.ExtrudeGeometry(cravShape, {
          depth: 0.034,
          bevelEnabled: true,
          bevelThickness: 0.008,
          bevelSize: 0.006,
          bevelSegments: 2,
        });
        cravGeo.translate(0, 0, -0.017);
        cravGeo.rotateY(-Math.PI / 2);
        const cravPod = registerMesh(new THREE.Mesh(cravGeo, trimMat), false);
        const cravZ = doorRearZ + 0.02;
        const cravP = evaluateCarProfile((cravZ - zMin) / L, g, dna);
        cravPod.position.set(side * (cravP.halfW * 0.988), lerp(rockerTopY, cravP.upperY, 0.44), cravZ);
        flankGroup.add(cravPod);

        // Sleek horizontal lower-door cravat spear with silver pinstripe
        const strakeZ = lerp(doorRearZ, doorFrontZ, 0.34);
        const strakeLen = (doorFrontZ - doorRearZ) * 0.44;
        const spP = evaluateCarProfile((strakeZ - zMin) / L, g, dna);
        const spear = registerMesh(
          new THREE.Mesh(createBevelBoxGeo(0.028, 0.048, strakeLen, 0.007), carbonMat),
          false
        );
        spear.position.set(side * (spP.halfW * 0.995) - hingeX, lerp(rockerTopY, spP.upperY, 0.36) - hingeY, strakeZ - hingeZ);
        doorPivot.add(spear);
        const pin = new THREE.Mesh(createBevelBoxGeo(0.032, 0.010, strakeLen * 0.86, 0.002), chromeMat);
        pin.position.set(side * (spP.halfW * 0.998) - hingeX, lerp(rockerTopY, spP.upperY, 0.36) - hingeY, strakeZ - hingeZ);
        doorPivot.add(pin);

        // 3. C-Pillar vertical black aero intake louver behind side window
        const cqZ = zCabRear + 0.14;
        const cqP = evaluateCarProfile((cqZ - zMin) / L, g, dna);
        const cVent = new THREE.Mesh(createBevelBoxGeo(0.022, 0.12, 0.048, 0.005), trimMat);
        cVent.position.set(
          side * lerp(cqP.halfW * 0.85, cqP.roofHalfW, 0.42),
          lerp(cqP.upperY, cqP.roofY, 0.42),
          cqZ
        );
        cVent.rotation.x = -0.32;
        cVent.rotation.z = side * 0.42;
        flankGroup.add(cVent);
      } else if (dna.signatures.includes('bugatti_c_line')) {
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

    // Open-ended recessed wheelhouse inner arch drum (NO flat outer semicircle caps blocking wheels!)
    const linerMat = new THREE.MeshStandardMaterial({
      color: 0x0a0c12,
      roughness: 0.94,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    for (const axleZ of [zFront, zRear]) {
      const uAxle = clamp((axleZ - zMin) / L, 0, 1);
      const ap = evaluateCarProfile(uAxle, g, dna);
      const linerGeo = new THREE.CylinderGeometry(archR * 0.97, archR * 0.97, wheelW * 1.25, 24, 1, true, 0, Math.PI);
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
      if (dna.signatures.includes('nevera_cravat_blade')) {
        // Signature Rimac Nevera trapezoidal dark carbon S-duct hood extractor
        const sdZ = lerp(zA, zB, 0.42);
        const sdP = evaluateCarProfile((sdZ - zMin) / L, g, dna);
        const sdPitch = Math.atan2(
          evaluateCarProfile(((sdZ + 0.14) - zMin) / L, g, dna).centerHoodY - sdP.centerHoodY,
          0.14
        );
        const sDuctFrame = registerMesh(
          new THREE.Mesh(createBevelBoxGeo(0.56, 0.022, 0.30, 0.008), carbonMat),
          false
        );
        sDuctFrame.position.set(0, sdP.centerHoodY + 0.015, sdZ);
        sDuctFrame.rotation.x = -sdPitch;
        grp.add(sDuctFrame);
        const sDuctCore = new THREE.Mesh(createBevelBoxGeo(0.48, 0.024, 0.22, 0.004), trimMat);
        sDuctCore.position.set(0, sdP.centerHoodY + 0.016, sdZ);
        sDuctCore.rotation.x = -sdPitch;
        grp.add(sDuctCore);
      } else if (dna.signatures.includes('mustang_shotgun_scoop') || dna.signatures.includes('transam_shaker_scoop')) {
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
        const stripeMat = DkmRealism.enhanceMaterial(new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(g.stripe_color || '#ffffff'),
          roughness: 0.16,
          metalness: 0.24,
          clearcoat: 0.94,
        }), 'solid_paint');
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
  // 4. SEAMLESS CLOSED CURVED FRONT & REAR VALENCE SHELLS
  // ------------------------------------------------------------------
  function buildValenceHalf(zInner, zTip, side, isFront, mat) {
    const valenceGrp = new THREE.Group();
    const rings = [];
    const steps = 10;
    const maxCurve = isCyber ? 0.04 : (isFront ? 0.13 : 0.08);
    const zCurve = (xf, t) => {
      const d = t * Math.pow(Math.abs(xf), 1.8) * maxCurve;
      return isFront ? -d : d;
    };

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const z = lerp(zInner, zTip, t);
      const u = clamp((z - zMin) / L, 0, 1);
      const p = evaluateCarProfile(u, g, dna);
      const hw = p.flaredHalfW;
      const yb = p.bottomY;
      const yt = p.upperY + 0.018;
      const yc = isFront ? p.centerHoodY + 0.022 : yt + 0.012;
      const ring = [
        [0, yb, z],
        [side * hw * 0.78, yb + 0.008, z + zCurve(0.78, t)],
        [side * hw * 0.99, lerp(yb, yt, 0.28), z + zCurve(0.99, t)],
        [side * hw * 1.006, lerp(yb, yt, 0.56), z + zCurve(1.0, t)],
        [side * hw * 0.90, yt + 0.006, z + zCurve(0.90, t)],
        [side * hw * 0.50, lerp(yt, yc, 0.55), z + zCurve(0.50, t)],
        [0, yc, z],
      ];
      if (side > 0) ring.reverse();
      rings.push(ring);
    }
    if (!isFront) rings.reverse();
    valenceGrp.add(registerMesh(new THREE.Mesh(createLoftGeometry(rings, false, false), mat)));

    // Watertight curved front/rear closing fascia plate (eliminates hollow tube look!)
    const uTip = clamp((zTip - zMin) / L, 0, 1);
    const ptTip = evaluateCarProfile(uTip, g, dna);
    const hwTip = ptTip.flaredHalfW;
    const ybTip = ptTip.bottomY;
    const ytTip = ptTip.upperY + 0.018;
    const ycTip = isFront ? ptTip.centerHoodY + 0.022 : ytTip + 0.012;
    const faceRows = [];
    for (let vy = 0; vy <= 4; vy++) {
      const fy = vy / 4;
      const row = [];
      for (let lx = 0; lx <= 6; lx++) {
        const xf = lx / 6;
        const yTop = lerp(ycTip, ytTip + 0.006, Math.pow(xf, 1.35));
        const yBot = lerp(ybTip, lerp(ybTip, ytTip, 0.28), Math.pow(xf, 2.2));
        const xScale = lerp(0.92, 0.995, Math.sin(fy * Math.PI * 0.65));
        const xVal = side * hwTip * xf * xScale;
        const yVal = lerp(yBot, yTop, fy);
        const zVal = zTip + zCurve(xf * xScale, 1.0);
        row.push([xVal, yVal, zVal]);
      }
      if (isFront ? side > 0 : side < 0) row.reverse();
      faceRows.push(row);
    }
    valenceGrp.add(registerMesh(new THREE.Mesh(createSurfacePatchGeometry(faceRows, false), mat)));
    return valenceGrp;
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
    const sideCargoL = [];
    const sideCargoR = [];
    const rearRows = [];
    const roofRows = [];

    const windEndU = isCyber
      ? 0.50
      : g.cabin_start - (isVan ? 0.085 : isBoxy ? 0.065 : dna.archetype === 'hyper_teardrop' || dna.archetype === 'wedge_sharp' ? 0.16 : 0.13);
    const isHatchLike = g.roof_type === 'hatch' || g.roof_type === 'suv_box' || g.roof_type === 'wagon' || isVan;
    const isContFast = g.roof_type === 'fastback' || dna.archetype === 'porsche_911' || g.body_style === 'porsche_gt';
    const rearGlassStartU = isCyber ? 0.48 : g.cabin_end + (isVan ? 0.045 : isHatchLike ? 0.04 : isContFast ? 0.15 : 0.10);
    const cargoSplitU = windEndU - 0.16;

    for (let i = 0; i <= cabStations; i++) {
      const uStart = isCyber ? 0.91 : g.cabin_start + 0.015;
      const uEnd = isCyber ? 0.04 : (isContFast ? Math.max(0.05, g.cabin_end - 0.07) : Math.max(0.03, g.cabin_end - (isHatchLike ? 0.025 : 0.02)));
      const u = lerp(uEnd, uStart, i / cabStations);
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

      // Swept Side Window Strips (or solid cargo panels aft of front cab for Cargo Vans)
      const rowL = [
        [-baseW, yb + 0.01, p.z],
        [-lerp(baseW, topW, 0.55), lerp(yb, yt, 0.56), p.z],
        [-topW * 0.97, yt - 0.016, p.z],
      ];
      const rowR = [
        [topW * 0.97, yt - 0.016, p.z],
        [lerp(baseW, topW, 0.55), lerp(yb, yt, 0.56), p.z],
        [baseW, yb + 0.01, p.z],
      ];
      if (isCargoVan && u < cargoSplitU) {
        sideCargoL.push(rowL);
        sideCargoR.push(rowR);
      } else {
        sideWinL.push(rowL);
        sideWinR.push(rowR);
      }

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
      greenhouseGroup.add(new THREE.Mesh(createSurfacePatchGeometry(rearRows, true), isCargoVan ? paintMat : glassMat));
    }
    if (sideWinL.length >= 2) {
      greenhouseGroup.add(new THREE.Mesh(createSurfacePatchGeometry(sideWinL, true), glassMat));
      greenhouseGroup.add(new THREE.Mesh(createSurfacePatchGeometry(sideWinR, true), glassMat));
    }
    if (sideCargoL.length >= 2) {
      greenhouseGroup.add(registerMesh(new THREE.Mesh(createSurfacePatchGeometry(sideCargoL, true), paintMat)));
      greenhouseGroup.add(registerMesh(new THREE.Mesh(createSurfacePatchGeometry(sideCargoR, true), paintRightMat)));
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

  // Flush contoured front splitter (follows curved nose planform with zero blocky corners)
  const splitterMat = isClassic ? chromeMat : dna.signatures.includes('nevera_cravat_blade') ? paintMat : carbonMat;
  const spHalf = (evaluateCarProfile(0.985, g, dna).halfW) * (isBoxy ? 0.96 : 0.92);
  const spDepth = isBoxy ? 0.12 : 0.14;
  const spCurveMax = dna.archetype === 'cyber_origami' ? 0.03 : 0.14;
  const spShape = new THREE.Shape();
  spShape.moveTo(-spHalf, -spCurveMax - spDepth * 0.65);
  for (let i = -8; i <= 8; i++) {
    const xf = i / 8;
    const xPt = xf * spHalf;
    const zLead = -Math.pow(Math.abs(xf), 1.8) * spCurveMax;
    spShape.lineTo(xPt, zLead);
  }
  spShape.lineTo(spHalf, -spCurveMax - spDepth * 0.65);
  spShape.closePath();
  const spGeo = new THREE.ExtrudeGeometry(spShape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  spGeo.rotateX(Math.PI / 2);
  const splitter = registerMesh(new THREE.Mesh(spGeo, splitterMat), false);
  splitter.position.set(0, ride + 0.032, zMax + 0.006);
  frontTrimGroup.add(splitter);

  if (dna.signatures.includes('splitter_diveplanes') && !isClassic && !isBoxy) {
    for (const sx of [-1, 1]) {
      const spEdge = sampleFrontSurface(sx * 0.90, 0.16, g, dna);
      const winglet = new THREE.Mesh(createBevelBoxGeo(0.016, 0.068, 0.14, 0.005), carbonMat);
      winglet.position.set(spEdge.x, ride + 0.066, spEdge.z - 0.02);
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
  } else if (dna.signatures.includes('nevera_cravat_blade')) {
    // Rimac Nevera trapezoidal dark carbon front mouth + metallic sensor cross-blade + outer air curtains
    const nevMouth = new THREE.Mesh(createBevelBoxGeo(W * 0.38, 0.135, 0.056, 0.012), trimMat);
    nevMouth.position.set(0, gfP.y - 0.035, gfP.z - 0.008);
    nevMouth.rotation.x = gfP.pitch * 0.6;
    frontTrimGroup.add(nevMouth);

    const nevBar = new THREE.Mesh(createBevelBoxGeo(W * 0.34, 0.016, 0.054, 0.004), chromeMat);
    nevBar.position.set(0, gfP.y + 0.005, gfP.z - 0.002);
    frontTrimGroup.add(nevBar);

    const fPlate = new THREE.Mesh(
      createBevelBoxGeo(0.28, 0.068, 0.014, 0.003),
      new THREE.MeshStandardMaterial({ map: tex.plateMap, roughness: 0.35 })
    );
    fPlate.position.set(0, gfP.y - 0.042, gfP.z + 0.022);
    frontTrimGroup.add(fPlate);

    for (const sx of [-1, 1]) {
      const cheekP = sampleFrontSurface(sx * 0.68, 0.24, g, dna);
      const cheek = new THREE.Mesh(createBevelBoxGeo(0.30, 0.12, 0.058, 0.014), carbonMat);
      cheek.position.set(cheekP.x, cheekP.y, cheekP.z + 0.002);
      cheek.rotation.set(cheekP.pitch, cheekP.yaw, 0);
      frontTrimGroup.add(cheek);

      const fenderEdge = sampleFrontSurface(sx * 0.94, 0.28, g, dna);
      const marker = new THREE.Mesh(createBevelBoxGeo(0.018, 0.016, 0.048, 0.003), amberMat);
      marker.position.set(fenderEdge.x, fenderEdge.y, fenderEdge.z - 0.14);
      frontTrimGroup.add(marker);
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

      if (dna.signatures.includes('nevera_cravat_blade')) {
        // Swept Rimac Nevera boomerang teardrop dark housing + continuous curved lower DRL + twin projectors
        hlMount.rotation.z = side * 0.28;
        const housing = new THREE.Mesh(createBevelBoxGeo(0.32, 0.088, 0.052, 0.016), trimMat);
        hlMount.add(housing);
        const drlCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-side * 0.145, -0.022, 0.022),
          new THREE.Vector3(0, -0.032, 0.024),
          new THREE.Vector3(side * 0.140, 0.014, 0.020),
        ]);
        hlMount.add(new THREE.Mesh(new THREE.TubeGeometry(drlCurve, 16, 0.009, 8, false), drlMat));
        for (const ox of [-side * 0.055, side * 0.045]) {
          const proj = new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 12), headlightMat);
          proj.position.set(ox, 0.006, 0.016);
          hlMount.add(proj);
        }
        const glassCover = new THREE.Mesh(createBevelBoxGeo(0.33, 0.094, 0.018, 0.008), lensGlassMat);
        glassCover.position.set(0, 0, 0.026);
        hlMount.add(glassCover);
      } else if (hStyle === 'round_classic' || hStyle === 'quad_round_rally') {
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

  if (dna.signatures.includes('nevera_cravat_blade')) {
    const rearMaskP = sampleRearSurface(0, 0.42, g, dna);
    const rearMask = registerMesh(new THREE.Mesh(createBevelBoxGeo(W * 0.62, 0.34, 0.044, 0.014), carbonMat), false);
    rearMask.position.set(0, rearMaskP.y, rearMaskP.z + 0.008);
    rearTrimGroup.add(rearMask);
    for (const sx of [-1, 1]) {
      const refP = sampleRearSurface(sx * 0.56, 0.22, g, dna);
      const reflector = new THREE.Mesh(createBevelBoxGeo(0.14, 0.018, 0.024, 0.004), taillightMat);
      reflector.position.set(refP.x, refP.y, refP.z - 0.012);
      reflector.rotation.y = refP.yaw;
      rearTrimGroup.add(reflector);
    }
  }

  const tStyle = g.taillight_style || 'sleek_led';
  if (dna.signatures.includes('nevera_cravat_blade')) {
    // Swept wraparound Rimac Nevera boomerang L-shaped LED tail blades
    for (const side of [-1, 1]) {
      const rpIn = sampleRearSurface(side * 0.32, 0.68, g, dna);
      const rpMid = sampleRearSurface(side * 0.68, 0.66, g, dna);
      const rpOut = sampleRearSurface(side * 0.88, 0.78, g, dna);
      const lCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(rpIn.x, rpIn.y, rpIn.z - 0.012),
        new THREE.Vector3(rpMid.x, rpMid.y - 0.022, rpMid.z - 0.014),
        new THREE.Vector3(rpOut.x, rpOut.y, rpOut.z + 0.035),
      ]);
      rearTrimGroup.add(new THREE.Mesh(new THREE.TubeGeometry(lCurve, 18, 0.015, 8, false), taillightMat));

      const housing = new THREE.Mesh(createBevelBoxGeo(0.30, 0.068, 0.034, 0.010), trimMat);
      housing.position.set(rpMid.x, rpMid.y, rpMid.z + 0.004);
      housing.rotation.set(rpMid.pitch, rpMid.yaw, 0);
      rearTrimGroup.add(housing);
    }
  } else if (tStyle === 'bar_futuristic') {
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

  if (dna.signatures.includes('nevera_cravat_blade')) {
    const wingY = deckAtTail + 0.095;
    const wingSpan = W * 0.80;
    const wingBlade = registerMesh(new THREE.Mesh(createAirfoilWingGeo(wingSpan, 0.24, 0.028), paintMat), false);
    wingBlade.position.set(0, wingY, wingZ + 0.02);
    wingBlade.rotation.x = 0.08;
    spoilerGroup.add(wingBlade);

    for (const s of [-1, 1]) {
      const tipCurv = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.085, 0.026, 0.22, 0.008), paintMat), false);
      tipCurv.position.set(s * (wingSpan / 2 + 0.035), wingY - 0.022, wingZ + 0.01);
      tipCurv.rotation.z = -s * 0.48;
      spoilerGroup.add(tipCurv);

      const arm = registerMesh(new THREE.Mesh(createBevelBoxGeo(0.024, 0.11, 0.10, 0.005), carbonMat), false);
      arm.position.set(s * (W * 0.18), deckAtTail + 0.045, wingZ + 0.05);
      arm.rotation.x = -0.32;
      spoilerGroup.add(arm);
    }
  } else if (spType === 'gt_wing' || spType === 'swan_neck' || spType === 'active_wing') {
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
  } else if (spType === 'roof_rack') {
    const rackSpanZ = Math.max(0.95, (zCabFront - zCabRear) * 0.72);
    const rackZ = lerp(zCabRear, zCabFront, 0.45);
    const rackHalfX = W * (g.cabin_width_ratio || 0.78) * 0.42;
    for (const s of [-1, 1]) {
      const rail = registerMesh(
        new THREE.Mesh(createBevelBoxGeo(0.036, 0.038, rackSpanZ, 0.010), trimMat),
        false
      );
      rail.position.set(s * rackHalfX, H + 0.034, rackZ);
      spoilerGroup.add(rail);
    }
    for (const zf of [-0.36, 0.0, 0.36]) {
      const bar = registerMesh(
        new THREE.Mesh(createBevelBoxGeo(rackHalfX * 2.04, 0.024, 0.044, 0.006), chromeMat),
        false
      );
      bar.position.set(0, H + 0.044, rackZ + zf * rackSpanZ);
      spoilerGroup.add(bar);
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

const RealCarModels = {
  token: 0,
};

async function buildRealCarModel(car, cfg) {
  const LoaderClass = typeof GLTFLoader !== 'undefined' ? GLTFLoader : window.GLTFLoader;
  if (!LoaderClass) {
    throw new Error('GLTFLoader não disponível neste contexto.');
  }

  const loader = new LoaderClass();
  const gltf = await loader.loadAsync(cfg.url);
  const rawModel = gltf.scene || (gltf.scenes && gltf.scenes[0]);
  if (!rawModel) {
    throw new Error('Ficheiro glTF/GLB sem cena raiz.');
  }

  const holder = new THREE.Group();
  holder.add(rawModel);

  // Orientação: usa rotationY do sidecar ou roda 90 graus se o eixo X for maior que Z
  if (cfg.rotationY != null && !Number.isNaN(Number(cfg.rotationY))) {
    rawModel.rotation.y = THREE.MathUtils.degToRad(Number(cfg.rotationY));
  } else {
    holder.updateMatrixWorld(true);
    const initBox = new THREE.Box3().setFromObject(holder);
    const initSize = new THREE.Vector3();
    initBox.getSize(initSize);
    if (initSize.x > initSize.z) {
      rawModel.rotation.y = Math.PI / 2;
    }
  }

  holder.updateMatrixWorld(true);
  const rotBox = new THREE.Box3().setFromObject(holder);
  if (rotBox.isEmpty()) {
    throw new Error('O ficheiro glTF/GLB não contém malhas 3D visíveis.');
  }
  const rotSize = new THREE.Vector3();
  rotBox.getSize(rotSize);

  const g = car.geometry || {};
  const targetL = Number(g.length) || 4.6;
  const targetW = Number(g.width) || 1.9;
  const targetH = Number(g.height) || 1.3;
  const scaleMult = cfg.scale != null && Number(cfg.scale) > 0 ? Number(cfg.scale) : 1;
  const spanRef = Math.max(0.05, rotSize.z, rotSize.x * 0.5);
  const rawScale = (targetL / spanRef) * scaleMult;
  const uniformScale = Number.isFinite(rawScale) ? Math.max(0.0005, Math.min(500, rawScale)) : 1;
  holder.scale.setScalar(uniformScale);

  holder.updateMatrixWorld(true);
  const scaledBox = new THREE.Box3().setFromObject(holder);
  const scaledCenter = new THREE.Vector3();
  scaledBox.getCenter(scaledCenter);
  const offsetY = Number(cfg.offsetY) || 0;
  holder.position.set(-scaledCenter.x, -scaledBox.min.y + offsetY, -scaledCenter.z);

  const root = new THREE.Group();
  root.add(holder);

  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(targetW * 1.56, targetL * 1.30),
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

  // Recolha de malhas, sombras e contagem de triângulos por material
  const wireframeTargets = [];
  const meshes = [];
  const matStats = new Map();

  function addMatTriCount(mat, tris) {
    if (!mat) return;
    let info = matStats.get(mat);
    if (!info) {
      info = { mat, tris: 0 };
      matStats.set(mat, info);
    }
    info.tris += tris;
  }

  holder.traverse((node) => {
    if (!node.isMesh) return;
    node.castShadow = true;
    node.receiveShadow = true;
    wireframeTargets.push(node);
    meshes.push(node);

    const geo = node.geometry;
    const totalTris = geo
      ? geo.index
        ? geo.index.count / 3
        : geo.attributes?.position
          ? geo.attributes.position.count / 3
          : 0
      : 0;

    if (Array.isArray(node.material)) {
      if (geo?.groups?.length) {
        for (const grp of geo.groups) {
          addMatTriCount(node.material[grp.materialIndex], (grp.count || 0) / 3);
        }
      } else {
        const share = totalTris / Math.max(1, node.material.length);
        for (const m of node.material) {
          addMatTriCount(m, share);
        }
      }
    } else if (node.material) {
      addMatTriCount(node.material, totalTris);
    }
  });

  // Deteção de materiais da carroçaria
  const selectedPaintMats = new Set();
  if (Array.isArray(cfg.paintMaterials) && cfg.paintMaterials.length > 0) {
    const exactSet = new Set(cfg.paintMaterials.map((s) => String(s)));
    for (const [m] of matStats) {
      if (exactSet.has(m.name)) selectedPaintMats.add(m);
    }
    if (selectedPaintMats.size === 0) {
      const lowerSet = new Set(cfg.paintMaterials.map((s) => String(s).toLowerCase()));
      for (const [m] of matStats) {
        if (m.name && lowerSet.has(m.name.toLowerCase())) selectedPaintMats.add(m);
      }
    }
  } else {
    const includeRe = /paint|carpaint|body|exterior|lack|car_?col/i;
    const excludeRe = /glass|window|tire|tyre|rubber|chrome|interior|light|lamp|rim|wheel|brake|black|carbon/i;
    for (const [m] of matStats) {
      const n = m.name || '';
      if (includeRe.test(n) && !excludeRe.test(n)) {
        selectedPaintMats.add(m);
      }
    }
    if (selectedPaintMats.size === 0) {
      let bestInfo = null;
      for (const info of matStats.values()) {
        const m = info.mat;
        const isOpaque = !m.transparent && (m.opacity === undefined || m.opacity >= 0.99);
        if (!isOpaque || m.map) continue;
        if (!bestInfo || info.tris > bestInfo.tris) {
          bestInfo = info;
        }
      }
      if (bestInfo) selectedPaintMats.add(bestInfo.mat);
    }
  }

  // Substitui cada material de pintura detetado por um MeshPhysicalMaterial compatível
  const paintReplaceMap = new Map();
  const bodyMaterials = [];
  const activeColor = state.paintOverride?.color || car.default_color;
  const activeFinish = state.paintOverride?.finish || car.paint_finish || 'metallic';

  for (const oldMat of selectedPaintMats) {
    const phys = new THREE.MeshPhysicalMaterial();
    if (oldMat.normalMap) phys.normalMap = oldMat.normalMap;
    if (oldMat.normalScale && phys.normalScale) phys.normalScale.copy(oldMat.normalScale);
    if (oldMat.aoMap) phys.aoMap = oldMat.aoMap;
    if (oldMat.roughnessMap) phys.roughnessMap = oldMat.roughnessMap;
    if (oldMat.side !== undefined) phys.side = oldMat.side;
    applyPaintFinish(phys, activeColor, activeFinish);
    paintReplaceMap.set(oldMat, phys);
    bodyMaterials.push(phys);
    oldMat.dispose();
  }

  for (const node of meshes) {
    if (Array.isArray(node.material)) {
      node.material = node.material.map((m) => paintReplaceMap.get(m) || m);
    } else if (node.material && paintReplaceMap.has(node.material)) {
      node.material = paintReplaceMap.get(node.material);
    }
  }

  const fallbackPaint = bodyMaterials[0] || new THREE.MeshPhysicalMaterial();
  root.userData = {
    isRealModel: true,
    paintMat: fallbackPaint,
    paintRightMat: fallbackPaint,
    bodyMaterials,
    shellMaterials: [],
    rightCutawayMeshes: [],
    explodeTargets: [],
    wireframeTargets,
    doors: [],
    popups: [],
    hoodPivot: null,
    frontClamshell: false,
    rearDeckPivot: null,
    autopsy: null,
    wheels: { spinGroups: [], frontSteerGroups: [] },
    headlightLights: [],
    headlightMat: new THREE.MeshStandardMaterial(),
    drlMat: new THREE.MeshStandardMaterial(),
    taillightMat: new THREE.MeshStandardMaterial(),
    amberMat: new THREE.MeshStandardMaterial(),
    bounds: { length: targetL, width: targetW, height: targetH },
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

  const rubberMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0x14171e,
    bumpMap: tex.tireBump,
    bumpScale: 0.015,
    roughness: 0.82,
    metalness: 0.06,
  }), 'rubber');

  const rimMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: alloyColorOverride || (spokeStyle === 'wire_classic' ? 0xf1f5f9 : 0xd6dde7),
    roughness: spokeStyle === 'wire_classic' ? 0.09 : 0.15,
    metalness: 0.95,
  }), 'cnc');

  const darkAlloyMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: alloyColorOverride || 0x262c37,
    roughness: 0.20,
    metalness: 0.88,
  }), 'cnc');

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
    const rotorMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
      map: tex.rotorMap,
      bumpMap: tex.rotorBump,
      bumpScale: 0.010,
      roughness: 0.22,
      metalness: 0.92,
    }), 'cnc');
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
  return { applyPaintFinish, buildCarModel, RealCarModels, buildRealCarModel };
})();
const { applyPaintFinish, buildCarModel, RealCarModels, buildRealCarModel } = CarBuilderMod;
"""

AUTOPSY_3D_JS = r"""
const Autopsy3dMod = (function () {
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function analyzeCarPowertrain(car) {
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
function buildAutopsyInternals(car, g) {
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
  const castAlumMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0xb8c2cf,
    bumpMap: tex.engineBump,
    bumpScale: 0.009,
    roughness: 0.32,
    metalness: 0.88,
  }), 'cast');

  const cncSteelMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0xd9e1ec,
    roughness: 0.16,
    metalness: 0.95,
  }), 'cnc');

  const darkMetalMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0x353e4c,
    bumpMap: tex.engineBump,
    bumpScale: 0.007,
    roughness: 0.42,
    metalness: 0.82,
  }), 'cast');

  const blockCutawayMat = new THREE.MeshPhysicalMaterial({
    color: 0x64748b,
    roughness: 0.18,
    metalness: 0.58,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08,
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

  const brassMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0xd8a84a,
    roughness: 0.22,
    metalness: 0.90,
  }), 'cnc');

  const copperMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0xd97742,
    roughness: 0.20,
    metalness: 0.93,
  }), 'cnc');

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

  const carbonInternalMat = DkmRealism.enhanceMaterial(new THREE.MeshPhysicalMaterial({
    color: 0x232832,
    map: tex.carbonMap,
    bumpMap: tex.carbonBump,
    bumpScale: 0.005,
    roughness: 0.22,
    metalness: 0.46,
    clearcoat: 0.88,
  }), 'carbon');

  const titaniumExhaustMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0xbd8a5e,
    roughness: 0.24,
    metalness: 0.92,
  }), 'cnc');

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

  const rubberMat = DkmRealism.enhanceMaterial(new THREE.MeshStandardMaterial({
    color: 0x14171f,
    roughness: 0.84,
    metalness: 0.08,
  }), 'rubber');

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
  return { analyzeCarPowertrain, buildAutopsyInternals };
})();
const { analyzeCarPowertrain, buildAutopsyInternals } = Autopsy3dMod;
"""

AUTOPSY_SVG_JS = r"""
const renderAutopsySvg = (function () {
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const f = (n) => Number(n).toFixed(1);

function hexToRgb(hex) {
  const clean = (hex || '#38bdf8').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16) || 0x38bdf8;
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbaHex(hex, alpha) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function tintHex(hex, factor) {
  const [r, g, b] = hexToRgb(hex);
  const adj = (c) => clamp(Math.round(factor > 1 ? c + (255 - c) * (factor - 1) : c * factor), 0, 255);
  return `rgb(${adj(r)}, ${adj(g)}, ${adj(b)})`;
}

/**
 * Generates an engineering CAD cross-section technical blueprint SVG
 * matching the vehicle's exact proportions, powertrain architecture, induction,
 * kinematics cross-section (pistons/rings/conrods/cams/valves/rotors/EV windings),
 * drivetrain, multi-link coilover suspension, cross-drilled brakes, cooling, and exhaust.
 */
function renderAutopsySvg(car, paintHex = null, activeSubsystem = 'all') {
  const g = car.geometry;
  const pt = analyzeCarPowertrain(car);
  const color = paintHex || car.default_color || '#e11d48';

  const W = 1160;
  const H = 520;
  const groundY = 414;

  // Map real-world meters (z in [-L/2..+L/2], y in [0..H_car]) -> SVG pixels
  // Keep side margins clear (x=218..942) for engineering leader callouts & dimension lines
  const availW = 700;
  const availH = 222;
  const scale = Math.min(availW / g.length, availH / Math.max(1.12, g.height));
  const carPxLen = g.length * scale;
  const offsetX = (W - carPxLen) / 2;

  const toX = (z) => offsetX + (z + g.length / 2) * scale;
  const toY = (yMeters) => groundY - yMeters * scale;

  const zMin = -g.length / 2;
  const zMax = g.length / 2;
  const xRearEnd = toX(zMin);
  const xFrontEnd = toX(zMax);
  const xRearAxle = toX(pt.zRear);
  const xFrontAxle = toX(pt.zFront);
  const wheelRpx = g.wheel_radius * scale;
  const wheelCy = groundY - wheelRpx;
  const archRpx = wheelRpx * (g.body_style === 'suv_boxy' || g.body_style === 'pickup' ? 1.24 : 1.18);
  const rideY = toY(g.ground_clearance);
  const floorY = toY(g.ground_clearance + 0.055);

  const isCyber = g.body_style === 'cyber_wedge';
  const isPickup = g.body_style === 'pickup';
  const isRoadster = g.roof_type === 'roadster';

  const xCabFront = toX(pt.zCabFront);
  const xCabRear = toX(pt.zCabRear);
  const yNose = toY(g.nose_height);
  const yHood = toY(g.hood_height);
  const yBelt = toY(g.beltline_height);
  const yDeck = toY(g.rear_deck_height);
  const yRoof = toY(g.height);

  // Subtle architectural valve-cover accent matched to marquee
  const brandLower = (car.brand || '').toLowerCase();
  let valveAccent = '#94a3b8';
  if (brandLower.includes('ferrari') || brandLower.includes('alfa') || brandLower.includes('honda') || brandLower.includes('honda/acura')) {
    valveAccent = '#ef4444';
  } else if (brandLower.includes('lamborghini') || brandLower.includes('mclaren') || brandLower.includes('koenigsegg')) {
    valveAccent = '#f59e0b';
  } else if (brandLower.includes('bugatti') || brandLower.includes('subaru') || brandLower.includes('alpine')) {
    valveAccent = '#38bdf8';
  } else if (brandLower.includes('aston') || brandLower.includes('jaguar')) {
    valveAccent = '#10b981';
  }
  const caliperColor = car.caliper_color || '#ef4444';
  const hasTurbo = pt.induction === 'turbo' || pt.induction === 'twin_turbo' || pt.induction === 'quad_turbo';
  const hasSupercharger = pt.induction === 'supercharged';

  const subOpacity = (key) => {
    if (!activeSubsystem || activeSubsystem === 'all') return '1';
    return activeSubsystem === key ? '1' : '0.20';
  };
  const subClass = (key) =>
    `svg-subsys ${activeSubsystem === key ? 'is-focused' : ''}`;

  // =========================================================
  // 1. OUTER CAR BODY SILHOUETTE & CUTAWAY APERTURES
  // =========================================================
  const windTopX = isCyber ? lerp(xRearEnd, xFrontEnd, 0.50) : lerp(xCabFront, xCabRear, 0.30);
  const rearRoofX = isCyber
    ? windTopX
    : g.roof_type === 'hatch' || g.roof_type === 'suv_box' || g.roof_type === 'wagon' || g.roof_type === 'van_cargo' || g.roof_type === 'van_passenger'
      ? xCabRear + 10
      : lerp(xCabRear, xCabFront, 0.25);

  let bodyPath;
  if (isCyber) {
    bodyPath = `
      M ${f(xRearEnd + 6)} ${f(rideY - 12)}
      L ${f(xRearEnd + 4)} ${f(yDeck)}
      L ${f(windTopX)} ${f(yRoof)}
      L ${f(xFrontEnd - 18)} ${f(yHood)}
      L ${f(xFrontEnd)} ${f(yNose)}
      L ${f(xFrontEnd - 6)} ${f(rideY)}
      L ${f(xFrontAxle + archRpx)} ${f(rideY)}
      A ${f(archRpx)} ${f(archRpx)} 0 0 0 ${f(xFrontAxle - archRpx)} ${f(rideY)}
      L ${f(xRearAxle + archRpx)} ${f(rideY)}
      A ${f(archRpx)} ${f(archRpx)} 0 0 0 ${f(xRearAxle - archRpx)} ${f(rideY)}
      L ${f(xRearEnd + 16)} ${f(rideY)}
      Z
    `;
  } else if (isRoadster) {
    bodyPath = `
      M ${f(xRearEnd + 4)} ${f(rideY - 10)}
      Q ${f(xRearEnd)} ${f(yDeck + 12)} ${f(xRearEnd + 14)} ${f(yDeck)}
      L ${f(xCabRear)} ${f(yBelt)}
      L ${f(xCabFront)} ${f(yBelt)}
      L ${f(xCabFront - 28)} ${f(yRoof)}
      L ${f(xCabFront - 18)} ${f(yRoof)}
      L ${f(xCabFront + 8)} ${f(yHood)}
      Q ${f(xFrontEnd - 24)} ${f(yHood + 10)} ${f(xFrontEnd)} ${f(yNose)}
      Q ${f(xFrontEnd + 3)} ${f(rideY)} ${f(xFrontEnd - 12)} ${f(rideY)}
      L ${f(xFrontAxle + archRpx)} ${f(rideY)}
      A ${f(archRpx)} ${f(archRpx)} 0 0 0 ${f(xFrontAxle - archRpx)} ${f(rideY)}
      L ${f(xRearAxle + archRpx)} ${f(rideY)}
      A ${f(archRpx)} ${f(archRpx)} 0 0 0 ${f(xRearAxle - archRpx)} ${f(rideY)}
      L ${f(xRearEnd + 14)} ${f(rideY)}
      Z
    `;
  } else {
    const bedDropY = isPickup ? toY(g.ground_clearance + 0.54) : yDeck;
    const rearDeckStart = isPickup ? xCabRear : xRearEnd + 14;
    bodyPath = `
      M ${f(xRearEnd + 4)} ${f(rideY - 12)}
      Q ${f(xRearEnd - 2)} ${f(yDeck + 12)} ${f(xRearEnd + 12)} ${f(bedDropY)}
      L ${f(rearDeckStart)} ${f(bedDropY)}
      ${isPickup ? `L ${f(xCabRear)} ${f(yRoof)}` : `Q ${f(lerp(xRearEnd, rearRoofX, 0.5))} ${f(lerp(yDeck, yRoof, 0.55))} ${f(rearRoofX)} ${f(yRoof)}`}
      Q ${f((rearRoofX + windTopX) / 2)} ${f(yRoof - 7)} ${f(windTopX)} ${f(yRoof)}
      Q ${f(lerp(windTopX, xCabFront, 0.55))} ${f(lerp(yRoof, yBelt, 0.35))} ${f(xCabFront + 6)} ${f(yBelt)}
      Q ${f(lerp(xCabFront, xFrontEnd, 0.55))} ${f(yHood - 4)} ${f(xFrontEnd - 22)} ${f(yHood + 8)}
      Q ${f(xFrontEnd - 2)} ${f(yNose - 8)} ${f(xFrontEnd)} ${f(yNose)}
      Q ${f(xFrontEnd + 3)} ${f(rideY)} ${f(xFrontEnd - 10)} ${f(rideY)}
      L ${f(xFrontAxle + archRpx)} ${f(rideY)}
      A ${f(archRpx)} ${f(archRpx)} 0 0 0 ${f(xFrontAxle - archRpx)} ${f(rideY)}
      L ${f(xRearAxle + archRpx)} ${f(rideY)}
      A ${f(archRpx)} ${f(archRpx)} 0 0 0 ${f(xRearAxle - archRpx)} ${f(rideY)}
      L ${f(xRearEnd + 14)} ${f(rideY)}
      Z
    `;
  }

  const glassPath = isRoadster
    ? `M ${f(xCabFront - 26)} ${f(yRoof + 4)} L ${f(xCabFront - 18)} ${f(yRoof + 4)} L ${f(xCabFront + 4)} ${f(yBelt - 3)} L ${f(xCabFront - 6)} ${f(yBelt - 3)} Z`
    : `
      M ${f(xCabRear + 12)} ${f(yBelt - 5)}
      Q ${f(lerp(xCabRear, rearRoofX, 0.5))} ${f(lerp(yBelt, yRoof, 0.58))} ${f(rearRoofX + 4)} ${f(yRoof + 8)}
      L ${f(windTopX - 4)} ${f(yRoof + 8)}
      Q ${f(lerp(windTopX, xCabFront, 0.55))} ${f(lerp(yRoof, yBelt, 0.40))} ${f(xCabFront - 4)} ${f(yBelt - 5)}
      Z
    `;

  // Rear wing CAD profile
  let spoilerSvg = '';
  if (g.has_spoiler || g.body_style === 'hypercar' || g.body_style === 'gt_race') {
    const sw = g.body_style === 'gt_race' ? 32 : 24;
    const sh = g.body_style === 'gt_race' ? 28 : 14;
    spoilerSvg = `
      <g opacity="0.88">
        <path d="M ${f(xRearEnd + 16)} ${f(yDeck)} L ${f(xRearEnd + 10)} ${f(yDeck - sh)}" stroke="${tintHex(color, 1.3)}" stroke-width="1.6"/>
        <path d="M ${f(xRearEnd - 4)} ${f(yDeck - sh - 3)} Q ${f(xRearEnd + sw * 0.45)} ${f(yDeck - sh - 7)} ${f(xRearEnd + sw)} ${f(yDeck - sh + 2)} L ${f(xRearEnd + sw - 3)} ${f(yDeck - sh + 6)} Q ${f(xRearEnd + sw * 0.45)} ${f(yDeck - sh - 1)} ${f(xRearEnd - 4)} ${f(yDeck - sh)} Z"
              fill="url(#bp-hatch)" stroke="${tintHex(color, 1.45)}" stroke-width="1.3"/>
      </g>
    `;
  }

  // =========================================================
  // 2. STRUCTURAL CHASSIS, ROLL CAGE & BATTERY / FUEL TANK
  // =========================================================
  const xChassisRear = xRearEnd + 16;
  const xChassisFront = xFrontEnd - 16;
  const isMono = pt.isMonocoque;
  let chassisSvg = `
    <!-- Crash structures & side datum beam -->
    <rect x="${f(xChassisRear)}" y="${f(floorY - 7)}" width="${f(xChassisFront - xChassisRear)}" height="9" rx="2"
          fill="${isMono ? 'url(#bp-hatch-cast)' : 'url(#bp-hatch)'}" stroke="#64748b" stroke-width="1.3"/>
    <rect x="${f(xFrontEnd - 18)}" y="${f(lerp(yNose, rideY, 0.52) - 8)}" width="14" height="16" rx="2"
          fill="url(#bp-hatch)" stroke="#475569" stroke-width="1.1"/>
    <rect x="${f(xRearEnd + 6)}" y="${f(lerp(yDeck, rideY, 0.56) - 7)}" width="12" height="14" rx="2"
          fill="url(#bp-hatch)" stroke="#475569" stroke-width="1.1"/>
  `;

  if (isMono) {
    // Carbon monocoque bulkhead cell + safety halo frame
    chassisSvg += `
      <path d="M ${f(xCabRear - 6)} ${f(floorY - 6)} L ${f(xCabRear - 6)} ${f(yBelt + 2)} L ${f(xCabFront + 4)} ${f(yBelt + 2)} L ${f(xCabFront + 10)} ${f(floorY - 6)} Z"
            fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 3"/>
      <path d="M ${f(xCabRear + 6)} ${f(floorY - 8)} L ${f(rearRoofX + 10)} ${f(yRoof + 11)} L ${f(windTopX - 6)} ${f(yRoof + 11)} L ${f(xCabFront - 8)} ${f(floorY - 8)}"
            fill="none" stroke="#64748b" stroke-width="1.5" stroke-opacity="0.72"/>
    `;
  }

  // EV Skateboard Battery Pack OR Hybrid HV Tunnel Pack OR ICE Fuel Cell
  let anchorBatteryX = (xFrontAxle + xRearAxle) * 0.5;
  let anchorBatteryY = floorY - 12;
  if (pt.isEV) {
    const batL = xRearAxle + wheelRpx * 0.85;
    const batR = xFrontAxle - wheelRpx * 0.85;
    const batW = Math.max(110, batR - batL);
    const batH = 18;
    const batY = floorY - batH - 4;
    anchorBatteryX = (batL + batR) / 2;
    anchorBatteryY = batY;
    const cellCount = clamp(Math.floor(batW / 14), 8, 16);
    const cellW = (batW - 14) / cellCount;
    let cells = '';
    for (let i = 0; i < cellCount; i++) {
      cells += `<rect x="${f(batL + 7 + i * cellW + 1)}" y="${f(batY + 3)}" width="${f(cellW - 2.2)}" height="${f(batH - 6)}" rx="1.2"
                      fill="#0a1628" stroke="#38bdf8" stroke-opacity="0.75" stroke-width="0.9"/>`;
    }
    chassisSvg += `
      <g>
        <rect x="${f(batL)}" y="${f(batY)}" width="${f(batW)}" height="${f(batH)}" rx="3"
              fill="url(#bp-hatch)" stroke="#38bdf8" stroke-width="1.5"/>
        ${cells}
        <!-- Dual HV Orange Busbars running fore-aft -->
        <line x1="${f(batL - 6)}" y1="${f(batY + 5)}" x2="${f(batR + 6)}" y2="${f(batY + 5)}" stroke="#f97316" stroke-width="1.6"/>
        <line x1="${f(batL)}" y1="${f(batY + batH - 3)}" x2="${f(batR)}" y2="${f(batY + batH - 3)}" stroke="#0ea5e9" stroke-width="1.1" stroke-dasharray="4 3"/>
      </g>
    `;
  } else {
    const tankX = pt.layout === 'front' ? xRearAxle - 46 : xCabFront - 36;
    const tankW = 46;
    const tankY = floorY - 25;
    anchorBatteryX = tankX + tankW / 2;
    anchorBatteryY = tankY;
    chassisSvg += `
      <rect x="${f(tankX)}" y="${f(tankY)}" width="${tankW}" height="18" rx="4"
            fill="url(#bp-hatch-cast)" stroke="${pt.isHybrid ? '#f97316' : '#64748b'}" stroke-width="1.4"/>
      <line x1="${f(tankX + 6)}" y1="${f(tankY + 6)}" x2="${f(tankX + tankW - 6)}" y2="${f(tankY + 6)}"
            stroke="${pt.isHybrid ? '#fb923c' : '#94a3b8'}" stroke-width="1" stroke-dasharray="4 3"/>
    `;
  }

  // =========================================================
  // 3. COCKPIT CUTAWAY (SCULPTED BUCKET SEAT, STEERING & DASH)
  // =========================================================
  const seatBackX = lerp(xCabRear, xCabFront, 0.24);
  const seatBaseY = floorY - 12;
  const seatTopY = lerp(floorY, yRoof, 0.66);
  const steerColX = xCabFront - 8;
  const steerColY = yBelt + 8;
  const steerWheelX = xCabFront - 28;
  const steerWheelY = lerp(yBelt, floorY, 0.22);

  const cockpitSvg = `
    <g opacity="0.88" pointer-events="none">
      <!-- Firewall Bulkhead -->
      <path d="M ${f(xCabFront + 4)} ${f(floorY - 6)} L ${f(xCabFront + 8)} ${f(yBelt + 1)} L ${f(xCabFront + 12)} ${f(yBelt + 1)} L ${f(xCabFront + 8)} ${f(floorY - 6)} Z"
            fill="url(#bp-hatch)" stroke="#475569" stroke-width="1.2"/>
      <!-- Dashboard Binnacle & HUD Screen -->
      <path d="M ${f(xCabFront - 14)} ${f(yBelt + 14)} Q ${f(xCabFront - 2)} ${f(yBelt - 2)} ${f(xCabFront + 8)} ${f(yBelt + 6)} L ${f(xCabFront + 8)} ${f(yBelt + 26)} L ${f(xCabFront - 10)} ${f(yBelt + 22)} Z"
            fill="url(#bp-hatch-cast)" stroke="#64748b" stroke-width="1.2"/>
      <!-- Steering Column & Alcantara Rim Profile -->
      <line x1="${f(steerColX + 8)}" y1="${f(steerColY + 8)}" x2="${f(steerWheelX)}" y2="${f(steerWheelY)}" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="${f(steerWheelX - 3)}" y1="${f(steerWheelY - 11)}" x2="${f(steerWheelX + 4)}" y2="${f(steerWheelY + 11)}" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Pedal Box -->
      <path d="M ${f(xCabFront - 10)} ${f(floorY - 10)} L ${f(xCabFront - 4)} ${f(floorY - 24)} M ${f(xCabFront - 4)} ${f(floorY - 10)} L ${f(xCabFront + 2)} ${f(floorY - 22)}"
            stroke="#64748b" stroke-width="1.6"/>
      <!-- Sectioned Carbon/Bolster Bucket Seat -->
      <path d="M ${f(seatBackX)} ${f(seatTopY)} Q ${f(seatBackX + 5)} ${f(seatBaseY - 12)} ${f(seatBackX + 12)} ${f(seatBaseY)} L ${f(seatBackX + 44)} ${f(seatBaseY)} L ${f(seatBackX + 46)} ${f(seatBaseY - 8)} Q ${f(seatBackX + 26)} ${f(seatBaseY - 9)} ${f(seatBackX + 18)} ${f(seatBaseY - 14)} Q ${f(seatBackX + 13)} ${f(lerp(seatBaseY, seatTopY, 0.55))} ${f(seatBackX + 9)} ${f(seatTopY)} Z"
            fill="url(#bp-hatch-cast)" stroke="#94a3b8" stroke-width="1.4"/>
      <ellipse cx="${f(seatBackX + 5)}" cy="${f(seatTopY - 4)}" rx="5.5" ry="7.5" fill="#090c12" stroke="#94a3b8" stroke-width="1.2"/>
      <!-- Rear Seat if 4-seat GT/Sedan/SUV -->
      ${g.cab_ratio > 0.34 ? `
        <path d="M ${f(xCabRear + 8)} ${f(seatTopY + 8)} L ${f(xCabRear + 16)} ${f(seatBaseY)} L ${f(xCabRear + 36)} ${f(seatBaseY)} L ${f(xCabRear + 38)} ${f(seatBaseY - 8)} L ${f(xCabRear + 20)} ${f(seatBaseY - 11)} L ${f(xCabRear + 14)} ${f(seatTopY + 8)} Z"
              fill="url(#bp-hatch)" stroke="#475569" stroke-width="1.1"/>
      ` : ''}
    </g>
  `;

  // =========================================================
  // 4. PRECISION ENGINE / EV POWERTRAIN LONGITUDINAL CUTAWAY
  // =========================================================
  const engineX = toX(pt.engineZ);
  const gearboxX = toX(pt.gearboxZ);
  const engineTopLimit = pt.layout === 'front' ? yHood + 9 : lerp(yBelt, yDeck, 0.55) + 4;
  const engBaseY = floorY - 6;
  const maxEngH = Math.max(54, engBaseY - engineTopLimit);
  const engH = Math.min(96, maxEngH);
  const engW = pt.isEV
    ? 68
    : clamp((pt.cylinders >= 8 ? 116 : pt.cylinders >= 6 ? 104 : 88) * (scale / 145), 76, 132);
  const engLeft = engineX - engW / 2;
  const engRight = engineX + engW / 2;
  const engTop = engBaseY - engH;

  let engineSvg = '';
  let coolingSvg = '';
  let drivetrainSvg = '';
  let exhaustSvg = '';

  let anchorEngineX = engineX;
  let anchorEngineY = engTop + 14;
  let anchorDrivetrainX = gearboxX;
  let anchorDrivetrainY = floorY - 22;
  let anchorCoolingX = toX(pt.radiatorZ);
  let anchorCoolingY = lerp(yNose, rideY, 0.45);
  let anchorExhaustX = engineX - 24;
  let anchorExhaustY = engBaseY - 12;

  if (pt.isEV) {
    // Twin or Rear/Front Electric Drive Units with copper windings + HV inverter
    const renderEdu = (cx, label) => {
      const cy = floorY - 26;
      const rOuter = 21;
      const rMid = 14;
      return `
        <g>
          <circle cx="${f(cx)}" cy="${f(cy)}" r="${rOuter}" fill="url(#bp-hatch)" stroke="#64748b" stroke-width="1.6"/>
          <circle cx="${f(cx)}" cy="${f(cy)}" r="${rMid}" fill="#05070b" stroke="#fb923c" stroke-width="2.4" stroke-dasharray="4 2.2"/>
          <circle cx="${f(cx)}" cy="${f(cy)}" r="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.4"/>
          <line x1="${f(cx - 7)}" y1="${f(cy)}" x2="${f(cx + 7)}" y2="${f(cy)}" stroke="#cbd5e1" stroke-width="1.2"/>
          <line x1="${f(cx)}" y1="${f(cy - 7)}" x2="${f(cx)}" y2="${f(cy + 7)}" stroke="#cbd5e1" stroke-width="1.2"/>
          <!-- SiC Inverter Box with cooling fins on top of EDU -->
          <rect x="${f(cx - 19)}" y="${f(cy - rOuter - 15)}" width="38" height="12" rx="2" fill="url(#bp-hatch-cast)" stroke="#38bdf8" stroke-width="1.3"/>
          <line x1="${f(cx - 14)}" y1="${f(cy - rOuter - 12)}" x2="${f(cx + 14)}" y2="${f(cy - rOuter - 12)}" stroke="#64748b" stroke-width="0.9"/>
          <line x1="${f(cx - 14)}" y1="${f(cy - rOuter - 8)}" x2="${f(cx + 14)}" y2="${f(cy - rOuter - 8)}" stroke="#f97316" stroke-width="1.2"/>
          <text x="${f(cx)}" y="${f(cy + rOuter + 11)}" text-anchor="middle" fill="#7dd3fc" font-family="Consolas, monospace" font-size="8.5">${label}</text>
        </g>
      `;
    };
    engineSvg = renderEdu(xRearAxle, 'EDU TRASEIRA');
    anchorEngineX = xRearAxle;
    anchorEngineY = floorY - 48;
    if (pt.drivetrain === 'awd') {
      engineSvg += renderEdu(xFrontAxle, 'EDU DIANTEIRA');
      // HV conduit to front EDU
      drivetrainSvg += `
        <path d="M ${f(xRearAxle + 20)} ${f(floorY - 22)} L ${f(xFrontAxle - 20)} ${f(floorY - 22)}"
              fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="6 3"/>
      `;
    }
    // Single-speed helical reduction gearbox next to rear axle
    drivetrainSvg += `
      <g>
        <circle cx="${f(xRearAxle + 24)}" cy="${f(floorY - 24)}" r="12" fill="#070a10" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 2"/>
        <circle cx="${f(xRearAxle + 36)}" cy="${f(floorY - 22)}" r="8" fill="#05070b" stroke="#64748b" stroke-width="1.3"/>
      </g>
    `;
    anchorDrivetrainX = xRearAxle + 28;
    anchorDrivetrainY = floorY - 24;

    // Electric Heat Pump & Battery Chiller Radiator at nose
    const radX = xFrontEnd - 30;
    const radY = lerp(yNose, rideY, 0.32);
    const radH = Math.max(26, rideY - radY - 6);
    coolingSvg = `
      <rect x="${f(radX)}" y="${f(radY)}" width="11" height="${f(radH)}" rx="2" fill="#050709" stroke="#38bdf8" stroke-width="1.5"/>
      <line x1="${f(radX + 2)}" y1="${f(radY + 4)}" x2="${f(radX + 9)}" y2="${f(radY + 4)}" stroke="#64748b" stroke-width="0.9"/>
      <line x1="${f(radX + 2)}" y1="${f(radY + radH * 0.5)}" x2="${f(radX + 9)}" y2="${f(radY + radH * 0.5)}" stroke="#64748b" stroke-width="0.9"/>
      <path d="M ${f(radX)} ${f(radY + radH - 6)} L ${f(xFrontAxle - 18)} ${f(floorY - 12)}" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="5 3"/>
    `;
    anchorCoolingX = radX + 5;
    anchorCoolingY = radY + radH * 0.4;

    // EV Aero Diffuser fins (no exhaust pipes!)
    exhaustSvg = `
      <g opacity="0.68">
        <path d="M ${f(xRearEnd + 8)} ${f(rideY - 2)} L ${f(xRearAxle - wheelRpx * 0.6)} ${f(floorY)}" stroke="#64748b" stroke-width="1.8"/>
        <line x1="${f(xRearEnd + 16)}" y1="${f(rideY - 6)}" x2="${f(xRearEnd + 34)}" y2="${f(rideY - 3)}" stroke="#475569" stroke-width="1.2"/>
        <line x1="${f(xRearEnd + 16)}" y1="${f(rideY - 10)}" x2="${f(xRearEnd + 34)}" y2="${f(rideY - 6)}" stroke="#475569" stroke-width="1.2"/>
      </g>
    `;
    anchorExhaustX = xRearEnd + 22;
    anchorExhaustY = rideY - 6;
  } else if (pt.engineFamily === 'rotary') {
    // Sectioned Wankel Twin-Rotor Cutaway
    const sumpY = engBaseY - 13;
    const housingY = engTop + 14;
    const housingH = sumpY - housingY;
    const chamberW = (engW - 14) / 2;
    let rotors = '';
    for (let r = 0; r < 2; r++) {
      const cx = engLeft + 7 + chamberW * (r + 0.5);
      const cy = housingY + housingH * 0.5;
      const rad = Math.min(chamberW * 0.42, housingH * 0.40);
      const rotAng = r * 0.8;
      // Epitrochoid waisted outer housing + Reuleaux rotor triangle
      const pts = [];
      for (let k = 0; k < 3; k++) {
        const a = rotAng + (k * Math.PI * 2) / 3;
        pts.push(`${f(cx + Math.cos(a) * rad * 0.85)},${f(cy + Math.sin(a) * rad * 0.85)}`);
      }
      rotors += `
        <rect x="${f(cx - chamberW * 0.46)}" y="${f(housingY + 2)}" width="${f(chamberW * 0.92)}" height="${f(housingH - 4)}" rx="${f(rad * 0.6)}"
              fill="#030508" stroke="#64748b" stroke-width="1.4"/>
        <polygon points="${pts.join(' ')}" fill="url(#bp-hatch)" stroke="#e2e8f0" stroke-width="1.5"/>
        <circle cx="${f(cx)}" cy="${f(cy)}" r="${f(rad * 0.28)}" fill="#070a0f" stroke="#38bdf8" stroke-width="1.2"/>
      `;
    }
    engineSvg = `
      <rect x="${f(engLeft)}" y="${f(housingY)}" width="${f(engW)}" height="${f(housingH)}" rx="6" fill="url(#bp-hatch-cast)" stroke="#64748b" stroke-width="1.6"/>
      ${rotors}
      <line x1="${f(engLeft - 6)}" y1="${f(housingY + housingH * 0.5)}" x2="${f(engRight + 6)}" y2="${f(housingY + housingH * 0.5)}" stroke="#cbd5e1" stroke-width="2.2"/>
      <!-- Oil Sump -->
      <path d="M ${f(engLeft + 4)} ${f(sumpY)} H ${f(engRight - 4)} L ${f(engRight - 9)} ${f(engBaseY)} H ${f(engLeft + 9)} Z" fill="url(#bp-oil-grad)" stroke="#475569" stroke-width="1.3"/>
    `;
  } else {
    // =====================================================
    // DETAILED PISTON ICE LONGITUDINAL CUTAWAY (DKM STYLE!)
    // Block + Hatched Walls + Pistons w/ Rings + Conrods +
    // Crankshaft Counterweights + DOHC Cams + Valves + Timing + Oil Sump
    // =====================================================
    const visCyl = (pt.engineFamily.startsWith('v') || pt.engineFamily.startsWith('w'))
      ? Math.min(4, Math.max(3, Math.ceil(pt.cylinders / 2)))
      : (pt.engineFamily.startsWith('flat') || pt.engineFamily.startsWith('boxer'))
        ? Math.min(3, Math.ceil(pt.cylinders / 2))
        : Math.min(4, Math.max(2, pt.cylinders));

    const valveCoverH = clamp(engH * 0.14, 9, 13);
    const headH = clamp(engH * 0.25, 16, 22);
    const blockH = clamp(engH * 0.38, 25, 36);
    const crankCaseH = clamp(engH * 0.12, 8, 12);
    const sumpH = clamp(engH * 0.11, 8, 11);

    const yValveCover = engTop;
    const yHeadTop = yValveCover + valveCoverH;
    const yDeckSplit = yHeadTop + headH;
    const yBlockBot = yDeckSplit + blockH;
    const yCrankCl = yBlockBot + crankCaseH * 0.35;
    const ySumpTop = yBlockBot + crankCaseH;
    const ySumpBot = Math.min(engBaseY, ySumpTop + sumpH);

    // Cylinder bank occupies right 78% of engW, leaving left/nose edge for timing belt/gears
    const timingW = 14;
    const bankX = engLeft + (pt.layout === 'front' ? 0 : timingW);
    const timingX = pt.layout === 'front' ? engRight - timingW : engLeft;
    const bankW = engW - timingW;
    const marginX = 5;
    const cylPitch = (bankW - marginX * 2) / visCyl;
    const boreW = cylPitch * 0.72;
    const pistonW = boreW * 0.86;
    const pistonH = clamp(blockH * 0.34, 8, 12);

    // Crank phase fractions: 0=TDC Ignition, 1=Mid-down, 2=BDC, 3=Mid-up
    const phases = [0.85, 0.35, 0.08, 0.55];

    let linersSvg = '';
    let headDetailsSvg = '';
    let camLobesSvg = '';
    let pistonsSvg = '';
    let crankWebsSvg = '';
    let septaSvg = '';

    for (let i = 0; i < visCyl; i++) {
      const cx = bankX + marginX + cylPitch * (i + 0.5);
      const frac = phases[i % phases.length]; // 0 = TDC (top), 1 = BDC (bottom)
      const isFiring = i === Math.min(2, visCyl - 1);

      // Cylinder Liner in deep obsidian
      linersSvg += `
        <rect x="${f(cx - boreW / 2)}" y="${f(yDeckSplit)}" width="${f(boreW)}" height="${f(blockH - 1)}"
              fill="#020305" stroke="#64748b" stroke-width="1"/>
      `;

      // Septum + Coolant Water Jacket between cylinders
      if (i < visCyl - 1) {
        const sepX = cx + boreW / 2;
        const sepW = cylPitch - boreW;
        septaSvg += `
          <rect x="${f(sepX)}" y="${f(yDeckSplit)}" width="${f(sepW)}" height="${f(blockH - 1)}"
                fill="url(#bp-hatch)" stroke="#475569" stroke-width="0.8"/>
          ${sepW > 4.2 ? `<rect x="${f(sepX + 1.5)}" y="${f(yDeckSplit + 4)}" width="${f(sepW - 3)}" height="${f(blockH * 0.55)}" rx="1"
                fill="#071019" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="0.7" stroke-dasharray="2 1.5"/>` : ''}
        `;
      }

      // Pent-roof combustion chamber + Ignition TDC glow
      const chH = 5.5;
      headDetailsSvg += `
        <path d="M ${f(cx - boreW * 0.46)} ${f(yDeckSplit)} L ${f(cx - boreW * 0.25)} ${f(yDeckSplit - chH)} H ${f(cx + boreW * 0.25)} L ${f(cx + boreW * 0.46)} ${f(yDeckSplit)} Z"
              fill="${isFiring ? '#161b26' : '#030407'}" stroke="${isFiring ? '#e2e8f0' : '#64748b'}" stroke-width="0.9"/>
        ${isFiring ? `<ellipse cx="${f(cx)}" cy="${f(yDeckSplit - 1)}" rx="${f(boreW * 0.42)}" ry="4.5" fill="url(#bp-burn-glow)"/>` : ''}
      `;

      // Intake & Exhaust Poppet Valves + Helical Springs + Spark Coil
      const vOff = boreW * 0.23;
      const inOpen = i === 0 ? 2.8 : 0;
      const exOpen = i === visCyl - 1 ? 2.8 : 0;
      headDetailsSvg += `
        <!-- Intake Valve + Spring -->
        <line x1="${f(cx - vOff)}" y1="${f(yHeadTop + 2)}" x2="${f(cx - vOff)}" y2="${f(yDeckSplit - chH + inOpen)}" stroke="#94a3b8" stroke-width="1.2"/>
        <line x1="${f(cx - vOff - 2.6)}" y1="${f(yDeckSplit - chH + inOpen)}" x2="${f(cx - vOff + 2.6)}" y2="${f(yDeckSplit - chH + inOpen)}" stroke="#cbd5e1" stroke-width="1.3"/>
        <path d="M ${f(cx - vOff - 2)} ${f(yHeadTop + 3)} l 4 2 -4 2 4 2 -4 2" fill="none" stroke="#64748b" stroke-width="0.8"/>
        <!-- Exhaust Valve + Spring -->
        <line x1="${f(cx + vOff)}" y1="${f(yHeadTop + 2)}" x2="${f(cx + vOff)}" y2="${f(yDeckSplit - chH + exOpen)}" stroke="${exOpen ? '#fb923c' : '#94a3b8'}" stroke-width="1.2"/>
        <line x1="${f(cx + vOff - 2.6)}" y1="${f(yDeckSplit - chH + exOpen)}" x2="${f(cx + vOff + 2.6)}" y2="${f(yDeckSplit - chH + exOpen)}" stroke="${exOpen ? '#fb923c' : '#cbd5e1'}" stroke-width="1.3"/>
        <path d="M ${f(cx + vOff - 2)} ${f(yHeadTop + 3)} l 4 2 -4 2 4 2 -4 2" fill="none" stroke="${exOpen ? '#fb923c' : '#64748b'}" stroke-width="0.8"/>
        <!-- Ignition Coil & Spark Plug -->
        <rect x="${f(cx - 1.5)}" y="${f(yValveCover + 2)}" width="3" height="${f(valveCoverH + headH - chH - 4)}" rx="0.8" fill="#05070b" stroke="${isFiring ? '#f8fafc' : '#64748b'}" stroke-width="0.8"/>
      `;

      // DOHC Cam Lobes
      camLobesSvg += `
        <ellipse cx="${f(cx - vOff)}" cy="${f(yHeadTop - 2.5)}" rx="${inOpen ? 2.2 : 3.2}" ry="${inOpen ? 3.8 : 2.1}" fill="#0a0e16" stroke="#cbd5e1" stroke-width="0.9"/>
        <ellipse cx="${f(cx + vOff)}" cy="${f(yHeadTop - 2.5)}" rx="${exOpen ? 2.2 : 3.2}" ry="${exOpen ? 3.8 : 2.1}" fill="#0a0e16" stroke="#cbd5e1" stroke-width="0.9"/>
      `;

      // Piston (3 rings + wrist pin + I-beam conrod + crankpin)
      const pisY = lerp(yDeckSplit + 2, yBlockBot - pistonH - 3, frac);
      const pinY = pisY + pistonH * 0.62;
      const crankPinY = yCrankCl + (frac - 0.5) * 9;
      pistonsSvg += `
        <rect x="${f(cx - pistonW / 2)}" y="${f(pisY)}" width="${f(pistonW)}" height="${f(pistonH)}" rx="1.6"
              fill="#0d111a" stroke="${isFiring ? '#f8fafc' : '#94a3b8'}" stroke-width="1.2"/>
        <!-- 3 Piston Rings -->
        <line x1="${f(cx - pistonW / 2)}" y1="${f(pisY + 2)}" x2="${f(cx + pistonW / 2)}" y2="${f(pisY + 2)}" stroke="${isFiring ? '#fb923c' : '#e2e8f0'}" stroke-width="0.9"/>
        <line x1="${f(cx - pistonW / 2)}" y1="${f(pisY + 3.8)}" x2="${f(cx + pistonW / 2)}" y2="${f(pisY + 3.8)}" stroke="#94a3b8" stroke-width="0.8"/>
        <line x1="${f(cx - pistonW / 2)}" y1="${f(pisY + 5.6)}" x2="${f(cx + pistonW / 2)}" y2="${f(pisY + 5.6)}" stroke="#64748b" stroke-width="0.7" stroke-dasharray="2 1"/>
        <!-- I-Beam Forged Conrod -->
        <polygon points="${f(cx - 2.2)},${f(pinY)} ${f(cx + 2.2)},${f(pinY)} ${f(cx + 3)},${f(crankPinY)} ${f(cx - 3)},${f(crankPinY)}"
                 fill="#090c12" stroke="#94a3b8" stroke-width="1"/>
        <line x1="${f(cx)}" y1="${f(pinY + 1.5)}" x2="${f(cx)}" y2="${f(crankPinY - 1.5)}" stroke="#cbd5e1" stroke-width="0.7"/>
        <!-- Wrist Pin & Crankpin Bearings -->
        <circle cx="${f(cx)}" cy="${f(pinY)}" r="2.2" fill="#030406" stroke="#cbd5e1" stroke-width="0.9"/>
        <circle cx="${f(cx)}" cy="${f(crankPinY)}" r="3.4" fill="#040507" stroke="#94a3b8" stroke-width="1.1"/>
      `;

      // Counterweighted Crankshaft Web
      const webDir = frac > 0.5 ? -1 : 1;
      crankWebsSvg += `
        <path d="M ${f(cx - 5.5)} ${f(yCrankCl)} Q ${f(cx)} ${f(yCrankCl + webDir * 10)} ${f(cx + 5.5)} ${f(yCrankCl)} L ${f(cx + 4)} ${f(yCrankCl - webDir * 7)} Q ${f(cx)} ${f(yCrankCl - webDir * 9)} ${f(cx - 4)} ${f(yCrankCl - webDir * 7)} Z"
              fill="url(#bp-hatch)" stroke="#64748b" stroke-width="0.95"/>
      `;
    }

    // Timing Sprockets + Chain/Belt + Cam Pulleys
    const timingCx = timingX + timingW * 0.5;
    const timingSvg = `
      <g>
        <circle cx="${f(timingCx)}" cy="${f(yHeadTop - 2)}" r="5.5" fill="#05070b" stroke="#94a3b8" stroke-width="1.2"/>
        <circle cx="${f(timingCx)}" cy="${f(yCrankCl)}" r="6" fill="#05070b" stroke="#94a3b8" stroke-width="1.3"/>
        <line x1="${f(timingCx - 5)}" y1="${f(yHeadTop - 2)}" x2="${f(timingCx - 5.5)}" y2="${f(yCrankCl)}" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 2"/>
        <line x1="${f(timingCx + 5)}" y1="${f(yHeadTop - 2)}" x2="${f(timingCx + 5.5)}" y2="${f(yCrankCl)}" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 2"/>
        <circle cx="${f(timingCx - 2)}" cy="${f(yDeckSplit + blockH * 0.5)}" r="3" fill="#05070b" stroke="#94a3b8" stroke-width="1"/>
      </g>
    `;

    // Intake Plenum / Twin-Turbo / Roots Supercharger overlay on Cylinder Head
    let inductionSvg = '';
    if (hasSupercharger) {
      inductionSvg = `
        <rect x="${f(bankX + 10)}" y="${f(yValveCover - 11)}" width="${f(bankW - 20)}" height="10" rx="3" fill="url(#bp-hatch-cast)" stroke="#cbd5e1" stroke-width="1.2"/>
        <circle cx="${f(timingCx)}" cy="${f(yValveCover - 6)}" r="4.5" fill="#05070b" stroke="#cbd5e1" stroke-width="1.1"/>
        <line x1="${f(timingCx + 3.5)}" y1="${f(yValveCover - 6)}" x2="${f(timingCx + 4.5)}" y2="${f(yCrankCl)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 1"/>
      `;
    } else if (hasTurbo) {
      const turboX = pt.layout === 'front' ? engLeft - 10 : engRight + 10;
      const turboY = yDeckSplit + 4;
      inductionSvg = `
        <g>
          <circle cx="${f(turboX)}" cy="${f(turboY)}" r="10.5" fill="#040507" stroke="#38bdf8" stroke-width="1.4"/>
          <circle cx="${f(turboX)}" cy="${f(turboY)}" r="6" fill="#090d14" stroke="#cbd5e1" stroke-width="1"/>
          <path d="M ${f(turboX)} ${f(turboY - 5)} L ${f(turboX + 1)} ${f(turboY)} L ${f(turboX + 5)} ${f(turboY + 1)} M ${f(turboX - 5)} ${f(turboY + 1)} L ${f(turboX)} ${f(turboY)} L ${f(turboX)} ${f(turboY + 5)}"
                stroke="#e2e8f0" stroke-width="1"/>
          <path d="M ${f(turboX)} ${f(turboY - 10.5)} Q ${f(turboX)} ${f(yValveCover + 4)} ${f(bankX + 8)} ${f(yValveCover + 4)}"
                fill="none" stroke="#38bdf8" stroke-width="1.6"/>
        </g>
      `;
    }

    engineSvg = `
      <!-- Outer Cylinder Block Hatching -->
      <rect x="${f(bankX)}" y="${f(yDeckSplit)}" width="${f(bankW)}" height="${f(blockH)}" fill="url(#bp-hatch)" stroke="#475569" stroke-width="1.4"/>
      ${linersSvg}
      ${septaSvg}
      <!-- Cylinder Head in -45 deg Cast Hatching -->
      <rect x="${f(bankX + 1)}" y="${f(yHeadTop)}" width="${f(bankW - 2)}" height="${f(headH)}" fill="url(#bp-hatch-cast)" stroke="#64748b" stroke-width="1.4"/>
      ${headDetailsSvg}
      <!-- Valve Cover + DOHC Camshaft -->
      <path d="M ${f(bankX + 2)} ${f(yHeadTop)} V ${f(yValveCover + 4)} Q ${f(bankX + 2)} ${f(yValveCover)} ${f(bankX + 8)} ${f(yValveCover)} H ${f(bankX + bankW - 8)} Q ${f(bankX + bankW - 2)} ${f(yValveCover)} ${f(bankX + bankW - 2)} ${f(yValveCover + 4)} V ${f(yHeadTop)} Z"
            fill="#06080c" stroke="${valveAccent}" stroke-width="1.4"/>
      <line x1="${f(bankX + 3)}" y1="${f(yHeadTop - 2.5)}" x2="${f(bankX + bankW - 3)}" y2="${f(yHeadTop - 2.5)}" stroke="#64748b" stroke-width="2.2"/>
      ${camLobesSvg}
      <!-- Pistons, Rings, Conrods & Crankshaft -->
      ${crankWebsSvg}
      <line x1="${f(bankX - 2)}" y1="${f(yCrankCl)}" x2="${f(bankX + bankW + 2)}" y2="${f(yCrankCl)}" stroke="#64748b" stroke-width="2.8"/>
      ${pistonsSvg}
      <!-- Oil Sump + Oil Pickup Strainer -->
      <path d="M ${f(bankX + 2)} ${f(ySumpTop)} H ${f(bankX + bankW - 2)} L ${f(bankX + bankW - 8)} ${f(ySumpBot)} H ${f(bankX + 8)} Z"
            fill="url(#bp-oil-grad)" stroke="#475569" stroke-width="1.3"/>
      <path d="M ${f(bankX + 10)} ${f(ySumpTop + 4)} Q ${f(bankX + bankW * 0.5)} ${f(ySumpTop + 2)} ${f(bankX + bankW - 10)} ${f(ySumpTop + 5)}"
            fill="none" stroke="#64748b" stroke-width="0.9" stroke-dasharray="4 3"/>
      <path d="M ${f(bankX + bankW * 0.72)} ${f(yCrankCl + 4)} V ${f(ySumpBot - 3)} H ${f(bankX + bankW * 0.85)}"
            fill="none" stroke="#94a3b8" stroke-width="1.5"/>
      ${timingSvg}
      ${inductionSvg}
      ${pt.isHybrid ? `
        <!-- Integrated P2 Hybrid E-Motor Disc on Flywheel -->
        <circle cx="${f(lerp(engineX, gearboxX, 0.5))}" cy="${f(yCrankCl)}" r="14" fill="url(#bp-hatch)" stroke="#f97316" stroke-width="1.8" stroke-dasharray="3 2"/>
      ` : ''}
    `;

    anchorEngineX = engineX;
    anchorEngineY = yValveCover + 4;

    // =====================================================
    // 5. GEARBOX CUTAWAY, FLYWHEEL, DRIVESHAFTS & DIFFS
    // =====================================================
    const gbDir = gearboxX >= engineX ? 1 : -1;
    const flyX = lerp(engineX, gearboxX, 0.36);
    const gbW = 46;
    const gbH = 26;
    const gbX = gearboxX - gbW / 2;
    const gbY = floorY - gbH - 9;

    drivetrainSvg = `
      <!-- Hatched Flywheel & Clutch Housing -->
      <rect x="${f(flyX - 4)}" y="${f(yCrankCl - 15)}" width="8" height="30" rx="2" fill="url(#bp-hatch)" stroke="#94a3b8" stroke-width="1.3"/>
      <!-- Stepped Gearbox Casing + Internal Helical Gears -->
      <path d="M ${f(gbX)} ${f(gbY)} H ${f(gbX + gbW)} L ${f(gbX + gbW - gbDir * 6)} ${f(gbY + gbH)} H ${f(gbX + gbDir * 4)} Z"
            fill="#04060a" stroke="#64748b" stroke-width="1.4"/>
      <rect x="${f(gbX + 9)}" y="${f(gbY + 4)}" width="6" height="17" rx="1" fill="url(#bp-hatch)" stroke="#94a3b8" stroke-width="1"/>
      <rect x="${f(gbX + 18)}" y="${f(gbY + 6)}" width="6" height="13" rx="1" fill="url(#bp-hatch)" stroke="#94a3b8" stroke-width="1"/>
      <rect x="${f(gbX + 27)}" y="${f(gbY + 7)}" width="5" height="11" rx="1" fill="url(#bp-hatch)" stroke="#94a3b8" stroke-width="1"/>
      <line x1="${f(gbX + 4)}" y1="${f(gbY + 12)}" x2="${f(gbX + gbW - 4)}" y2="${f(gbY + 12)}" stroke="#cbd5e1" stroke-width="1.8"/>
    `;

    // Propshafts / Differentials
    if (pt.drivetrain === 'rwd' || pt.drivetrain === 'awd') {
      drivetrainSvg += `
        <line x1="${f(gearboxX)}" y1="${f(gbY + 13)}" x2="${f(xRearAxle)}" y2="${f(floorY - 16)}" stroke="#94a3b8" stroke-width="3.2"/>
        <line x1="${f(gearboxX)}" y1="${f(gbY + 13)}" x2="${f(xRearAxle)}" y2="${f(floorY - 16)}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="6 4"/>
        <circle cx="${f(xRearAxle)}" cy="${f(floorY - 16)}" r="10.5" fill="url(#bp-hatch)" stroke="#94a3b8" stroke-width="1.3"/>
      `;
    }
    if (pt.drivetrain === 'fwd' || pt.drivetrain === 'awd') {
      drivetrainSvg += `
        <line x1="${f(gearboxX)}" y1="${f(gbY + 13)}" x2="${f(xFrontAxle)}" y2="${f(floorY - 16)}" stroke="#94a3b8" stroke-width="2.6"/>
        <circle cx="${f(xFrontAxle)}" cy="${f(floorY - 16)}" r="9.5" fill="url(#bp-hatch)" stroke="#94a3b8" stroke-width="1.3"/>
      `;
    }
    anchorDrivetrainX = gearboxX;
    anchorDrivetrainY = gbY + 4;

    // =====================================================
    // 6. RADIATOR, WATER PUMP, INTERCOOLER & COOLANT PIPES
    // =====================================================
    const radX = toX(pt.radiatorZ) - 6;
    const radY = lerp(yNose, rideY, 0.25);
    const radH = Math.max(24, rideY - radY - 6);
    coolingSvg = `
      <rect x="${f(radX)}" y="${f(radY)}" width="11" height="${f(radH)}" rx="2" fill="#05070a" stroke="#38bdf8" stroke-width="1.5"/>
      <line x1="${f(radX + 2)}" y1="${f(radY + radH * 0.25)}" x2="${f(radX + 9)}" y2="${f(radY + radH * 0.25)}" stroke="#64748b" stroke-width="0.9"/>
      <line x1="${f(radX + 2)}" y1="${f(radY + radH * 0.5)}" x2="${f(radX + 9)}" y2="${f(radY + radH * 0.5)}" stroke="#64748b" stroke-width="0.9"/>
      <line x1="${f(radX + 2)}" y1="${f(radY + radH * 0.75)}" x2="${f(radX + 9)}" y2="${f(radY + radH * 0.75)}" stroke="#64748b" stroke-width="0.9"/>
      <!-- Water pump + upper/lower coolant hose -->
      <path d="M ${f(radX + 1)} ${f(radY + 5)} Q ${f(lerp(radX, engineX, 0.5))} ${f(radY)} ${f(engRight)} ${f(yHeadTop + 6)}"
            fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="5 2.5"/>
      <path d="M ${f(radX + 1)} ${f(radY + radH - 5)} L ${f(engineX)} ${f(ySumpTop)}"
            fill="none" stroke="#0284c7" stroke-width="1.4" stroke-opacity="0.78"/>
      ${hasTurbo ? `
        <!-- Front Intercooler Core -->
        <rect x="${f(radX - 10)}" y="${f(radY + radH * 0.48)}" width="8" height="${f(radH * 0.52)}" rx="1.5" fill="url(#bp-hatch)" stroke="#7dd3fc" stroke-width="1.1"/>
      ` : ''}
    `;
    anchorCoolingX = radX + 4;
    anchorCoolingY = radY + radH * 0.4;

    // =====================================================
    // 7. EXHAUST HEADERS, CATALYTIC CONVERTER & REAR MUFFLERS
    // =====================================================
    const catX = lerp(engineX, xRearEnd, 0.36);
    const mufX = xRearEnd + 36;
    const exhY = rideY - 5;
    exhaustSvg = `
      <!-- Primaries / Exhaust Header -->
      <path class="bp-hot" stroke-width="1.9"
            d="M ${f(bankX + 10)} ${f(yHeadTop + 8)} Q ${f(bankX)} ${f(exhY)} ${f(catX)} ${f(exhY - 2)}
               M ${f(bankX + bankW * 0.45)} ${f(yHeadTop + 8)} Q ${f(bankX + bankW * 0.3)} ${f(exhY)} ${f(catX)} ${f(exhY - 2)}"
            fill="none"/>
      <!-- Underbody Main Exhaust Pipe + Honeycomb Cat -->
      <path class="bp-hot" stroke-width="2.1" d="M ${f(catX)} ${f(exhY - 2)} H ${f(mufX)}" fill="none"/>
      <rect x="${f(catX - 11)}" y="${f(exhY - 7)}" width="22" height="10" rx="3" fill="url(#bp-hatch)" stroke="#fb923c" stroke-width="1.3"/>
      <!-- Rear Silencer & Tailpipe -->
      <rect x="${f(xRearEnd + 16)}" y="${f(exhY - 9)}" width="22" height="14" rx="4" fill="url(#bp-hatch-cast)" stroke="#94a3b8" stroke-width="1.4"/>
      <line x1="${f(xRearEnd + 3)}" y1="${f(exhY - 2)}" x2="${f(xRearEnd + 16)}" y2="${f(exhY - 2)}" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"/>
    `;
    anchorExhaustX = mufX - 8;
    anchorExhaustY = exhY - 5;
  }

  // =========================================================
  // 8. DOUBLE WISHBONE & PROGRESSIVE COILOVER SUSPENSION
  // =========================================================
  const renderSuspensionUnit = (cx) => {
    const topY = wheelCy - wheelRpx * 0.94;
    const botY = wheelCy + 3;
    const strutX = cx - 9;
    return `
      <g>
        <!-- Upper & Lower A-Arms -->
        <path d="M ${f(cx)} ${f(wheelCy - wheelRpx * 0.34)} L ${f(cx + 22)} ${f(wheelCy - wheelRpx * 0.28)} L ${f(cx - 22)} ${f(wheelCy - wheelRpx * 0.28)}"
              fill="none" stroke="#94a3b8" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M ${f(cx)} ${f(botY)} L ${f(cx + 26)} ${f(botY + 5)} L ${f(cx - 26)} ${f(botY + 5)}"
              fill="none" stroke="#64748b" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Damper Tube + Top Hat -->
        <rect x="${f(strutX - 5)}" y="${f(topY)}" width="10" height="4" rx="1" fill="#cbd5e1"/>
        <line x1="${f(strutX)}" y1="${f(topY + 4)}" x2="${f(cx)}" y2="${f(botY)}" stroke="#cbd5e1" stroke-width="2.8"/>
        <!-- Progressive Coilover Helical Spring -->
        <path d="M ${f(strutX - 5)} ${f(topY + 8)} l 11 4.5 -11 4.5 11 4.5 -11 4.5 11 4.5"
              fill="none" stroke="#f59e0b" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    `;
  };

  // =========================================================
  // 9. CROSS-DRILLED BRAKE DISCS, 6-PISTON CALIPER & RIMS
  // =========================================================
  const renderWheelAndBrake = (cx) => {
    const rimR = wheelRpx * (g.spoke_style === 'offroad_beadlock' ? 0.56 : 0.72);
    const rotorR = rimR * 0.78;
    const spokeCount =
      g.spoke_style === 'multi_mesh' ? 10 :
      g.spoke_style === 'wire_classic' ? 14 :
      g.spoke_style === 'offroad_beadlock' || g.spoke_style === 'aero_disc' ? 6 : 5;

    let spokesSvg = '';
    for (let i = 0; i < spokeCount; i++) {
      const a = (i * Math.PI * 2) / spokeCount;
      const x1 = cx + Math.cos(a) * (rimR * 0.22);
      const y1 = wheelCy + Math.sin(a) * (rimR * 0.22);
      const x2 = cx + Math.cos(a) * (rimR * 0.94);
      const y2 = wheelCy + Math.sin(a) * (rimR * 0.94);
      if (g.spoke_style === 'twin_5') {
        const px = -Math.sin(a) * 3.0;
        const py = Math.cos(a) * 3.0;
        spokesSvg += `<line x1="${f(x1 + px)}" y1="${f(y1 + py)}" x2="${f(x2 + px * 1.25)}" y2="${f(y2 + py * 1.25)}" stroke="#94a3b8" stroke-width="2.1" stroke-linecap="round"/>`;
        spokesSvg += `<line x1="${f(x1 - px)}" y1="${f(y1 - py)}" x2="${f(x2 - px * 1.25)}" y2="${f(y2 - py * 1.25)}" stroke="#94a3b8" stroke-width="2.1" stroke-linecap="round"/>`;
      } else {
        spokesSvg += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="#94a3b8" stroke-width="${g.spoke_style === 'wire_classic' ? '1.1' : '3.0'}" stroke-linecap="round"/>`;
      }
    }

    let drillHoles = '';
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      for (const frac of [0.58, 0.74, 0.88]) {
        const hx = cx + Math.cos(a + frac * 0.18) * (rotorR * frac);
        const hy = wheelCy + Math.sin(a + frac * 0.18) * (rotorR * frac);
        drillHoles += `<circle cx="${f(hx)}" cy="${f(hy)}" r="0.9" fill="#050608"/>`;
      }
    }

    return `
      <g>
        <!-- Vented Cross-Drilled Brake Rotor -->
        <circle cx="${f(cx)}" cy="${f(wheelCy)}" r="${f(rotorR)}" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.3"/>
        <circle cx="${f(cx)}" cy="${f(wheelCy)}" r="${f(rotorR * 0.44)}" fill="#070a10" stroke="#64748b" stroke-width="1.1"/>
        ${drillHoles}
        <!-- Multi-Piston Brake Caliper -->
        <path d="M ${f(cx - rotorR * 0.94)} ${f(wheelCy - rotorR * 0.56)}
                 A ${f(rotorR)} ${f(rotorR)} 0 0 0 ${f(cx - rotorR * 0.94)} ${f(wheelCy + rotorR * 0.56)}
                 L ${f(cx - rotorR * 0.62)} ${f(wheelCy + rotorR * 0.42)}
                 A ${f(rotorR * 0.68)} ${f(rotorR * 0.68)} 0 0 1 ${f(cx - rotorR * 0.62)} ${f(wheelCy - rotorR * 0.42)} Z"
              fill="${caliperColor}" stroke="#f8fafc" stroke-width="0.9" fill-opacity="0.88"/>
        <!-- Ghosted Tire & Rim Barrel -->
        <g opacity="0.46">
          <circle cx="${f(cx)}" cy="${f(wheelCy)}" r="${f(wheelRpx)}" fill="none" stroke="#475569" stroke-width="${f(wheelRpx - rimR)}"/>
          <circle cx="${f(cx)}" cy="${f(wheelCy)}" r="${f(wheelRpx)}" fill="none" stroke="#64748b" stroke-width="1.4"/>
          <circle cx="${f(cx)}" cy="${f(wheelCy)}" r="${f(rimR)}" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
          ${spokesSvg}
          <circle cx="${f(cx)}" cy="${f(wheelCy)}" r="${f(rimR * 0.21)}" fill="#0a0e16" stroke="#cbd5e1" stroke-width="1.3"/>
        </g>
      </g>
    `;
  };

  // =========================================================
  // 10. ENGINEERING CAD NUMBERED CALLOUT PILLS + LEADERS
  // =========================================================
  const makeCalloutLeft = (num, label, subsys, pillY, targetX, targetY) => {
    const px = 16;
    const pw = 186;
    const ph = 24;
    const elbowX = lerp(px + pw, targetX, 0.42);
    const focused = activeSubsystem === subsys;
    const muted = activeSubsystem !== 'all' && !focused;
    return `
      <g class="bp-callout ${focused ? 'is-focused' : ''}" data-subsystem="${subsys}" style="opacity:${muted ? 0.30 : 1}; cursor:pointer">
        <polyline class="bp-leader" points="${px + pw},${pillY + ph / 2} ${f(elbowX)},${pillY + ph / 2} ${f(targetX)},${f(targetY)}"/>
        <circle cx="${f(targetX)}" cy="${f(targetY)}" r="3.2" fill="#94a3b8"/>
        <circle cx="${f(targetX)}" cy="${f(targetY)}" r="6.8" fill="none" stroke="#94a3b8" stroke-opacity="0.42"/>
        <rect class="bp-pill" x="${px}" y="${pillY}" width="${pw}" height="${ph}"/>
        <text class="bp-label" x="${px + 10}" y="${pillY + ph / 2}">${num} · ${label}</text>
      </g>
    `;
  };

  const makeCalloutRight = (num, label, subsys, pillY, targetX, targetY) => {
    const pw = 186;
    const px = W - 16 - pw;
    const ph = 24;
    const elbowX = lerp(px, targetX, 0.42);
    const focused = activeSubsystem === subsys;
    const muted = activeSubsystem !== 'all' && !focused;
    return `
      <g class="bp-callout ${focused ? 'is-focused' : ''}" data-subsystem="${subsys}" style="opacity:${muted ? 0.30 : 1}; cursor:pointer">
        <polyline class="bp-leader" points="${px},${pillY + ph / 2} ${f(elbowX)},${pillY + ph / 2} ${f(targetX)},${f(targetY)}"/>
        <circle cx="${f(targetX)}" cy="${f(targetY)}" r="3.2" fill="#94a3b8"/>
        <circle cx="${f(targetX)}" cy="${f(targetY)}" r="6.8" fill="none" stroke="#94a3b8" stroke-opacity="0.42"/>
        <rect class="bp-pill" x="${px}" y="${pillY}" width="${pw}" height="${ph}"/>
        <text class="bp-label" x="${px + pw - 10}" y="${pillY + ph / 2}" text-anchor="end">${num} · ${label}</text>
      </g>
    `;
  };

  const callout1 = pt.isEV ? 'UNIDADE MOTRIZ ELÉTR.' : pt.engineFamily === 'rotary' ? 'MOTOR ROTATIVO WANKEL' : `MOTOR ${pt.cylinders} CIL. CORTE`;
  const callout2 = pt.isEV ? 'INVERSOR SiC + BATERIA' : hasTurbo ? 'TURBO & SOBRE-ALIM.' : hasSupercharger ? 'COMPRESSOR VOLUMÉTRICO' : 'ADMISSÃO & DISTRIBUIÇÃO';
  const callout3 = pt.isEV ? 'SISTEMA ESCAPE / DIFUSOR' : 'COLETOR ESCAPE & CAT.';
  const callout4 = pt.isEV ? 'BOMBA CALOR / CHILLER' : 'RADIADOR & ARREFECIMENTO';
  const callout5 = pt.isEV ? 'REDUTOR HELICOIDAL' : `CAIXA ${pt.drivetrain.toUpperCase()} & DIFERENCIAL`;
  const callout6 = isMono ? 'MONOCASCO & SEGURANÇA' : 'CHASSIS ESTRUTURAL';

  const calloutsSvg = `
    ${makeCalloutLeft('01', callout1, 'engine', 96, anchorEngineX, anchorEngineY)}
    ${makeCalloutLeft('02', callout2, 'engine', 132, pt.isEV ? xRearAxle : engLeft + 8, pt.isEV ? floorY - 34 : yDeck + 6)}
    ${makeCalloutLeft('03', callout3, 'exhaust', 228, anchorExhaustX, anchorExhaustY)}
    ${makeCalloutLeft('04', 'COILOVERS & TRAVÕES', 'suspension', 264, xRearAxle - 8, wheelCy - wheelRpx * 0.55)}
    ${makeCalloutRight('05', callout4, 'cooling', 96, anchorCoolingX, anchorCoolingY)}
    ${makeCalloutRight('06', callout5, 'drivetrain', 132, anchorDrivetrainX, anchorDrivetrainY)}
    ${makeCalloutRight('07', callout6, 'chassis', 228, anchorBatteryX, anchorBatteryY)}
    ${makeCalloutRight('08', 'TRAVÃO PERFURADO Ø380', 'suspension', 264, xFrontAxle + 10, wheelCy)}
  `;

  const wheelbaseM = (g.wheelbase ?? (pt.zFront - pt.zRear)).toFixed(2);
  const lengthM = g.length.toFixed(2);
  const heightM = g.height.toFixed(2);

  return `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Planta Técnica CAD ${car.brand} ${car.model}">
      <defs>
        <style>
          .bp-dim { stroke: rgba(148,163,184,0.20); stroke-width: 0.8; stroke-dasharray: 4 4; }
          .bp-hot { stroke: #fb923c; stroke-opacity: 0.85; stroke-linecap: round; }
          .bp-leader { fill: none; stroke: rgba(148,163,184,0.50); stroke-width: 1.05; stroke-dasharray: 3.5 3; }
          .bp-pill { fill: rgba(6,8,13,0.92); stroke: rgba(100,116,139,0.52); stroke-width: 1; rx: 4; transition: stroke 0.2s, fill 0.2s; }
          .bp-callout:hover .bp-pill, .bp-callout.is-focused .bp-pill { stroke: #38bdf8; fill: rgba(12,24,42,0.96); }
          .bp-callout:hover .bp-leader, .bp-callout.is-focused .bp-leader { stroke: #38bdf8; stroke-dasharray: none; }
          .bp-label { fill: #e2e8f0; font-family: 'Consolas', 'Courier New', monospace; font-size: 9.8px; font-weight: 700; letter-spacing: 0.45px; dominant-baseline: central; }
          .svg-subsys { transition: opacity 0.2s ease; }
          @media (prefers-reduced-motion: no-preference) {
            .bp-ignition-glow { animation: bpPulse 2.4s ease-in-out infinite; }
          }
          @keyframes bpPulse { 0%,100% { opacity: 0.35; } 50% { opacity: 0.95; } }
        </style>

        <!-- DKM-style Engineering CAD Grid -->
        <pattern id="bp-grid-s" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ffffff" stroke-opacity="0.042" stroke-width="0.7"/>
        </pattern>
        <pattern id="bp-grid-m" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" fill="url(#bp-grid-s)"/>
          <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#ffffff" stroke-opacity="0.088" stroke-width="1"/>
        </pattern>

        <!-- Diagonal 45° & -45° Cross-Section CAD Hatching -->
        <pattern id="bp-hatch" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <rect width="7" height="7" fill="#05070b"/>
          <line x1="0" y1="0" x2="0" y2="7" stroke="#64748b" stroke-opacity="0.28" stroke-width="1"/>
        </pattern>
        <pattern id="bp-hatch-cast" width="9" height="9" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
          <rect width="9" height="9" fill="#07090e"/>
          <line x1="0" y1="0" x2="0" y2="9" stroke="#475569" stroke-opacity="0.24" stroke-width="0.9"/>
        </pattern>

        <radialGradient id="bp-bg" cx="50%" cy="46%" r="65%">
          <stop offset="0%" stop-color="#0b1019"/>
          <stop offset="65%" stop-color="#06080c"/>
          <stop offset="100%" stop-color="#030406"/>
        </radialGradient>

        <radialGradient id="bp-burn-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fb923c" stop-opacity="0.65"/>
          <stop offset="50%" stop-color="#e2e8f0" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="bp-oil-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0a0c10" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#030406" stop-opacity="0.98"/>
        </linearGradient>

        <linearGradient id="paintCad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${rgbaHex(color, 0.16)}"/>
          <stop offset="55%" stop-color="${rgbaHex(color, 0.06)}"/>
          <stop offset="100%" stop-color="rgba(5,7,11,0.04)"/>
        </linearGradient>
      </defs>

      <!-- Obsidian CAD Studio Canvas + Architectural Grid -->
      <rect width="${W}" height="${H}" rx="12" fill="url(#bp-bg)"/>
      <rect width="${W}" height="${H}" rx="12" fill="url(#bp-grid-m)"/>

      <!-- Outer Technical Frame + Registration Ticks -->
      <rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="9" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>

      <!-- Orthogonal Datum / Axis Reference Lines -->
      <line class="bp-dim" x1="16" y1="${f(wheelCy)}" x2="${W - 16}" y2="${f(wheelCy)}"/>
      <line class="bp-dim" x1="${f(xRearAxle)}" y1="68" x2="${f(xRearAxle)}" y2="${groundY + 24}"/>
      <line class="bp-dim" x1="${f(xFrontAxle)}" y1="68" x2="${f(xFrontAxle)}" y2="${groundY + 24}"/>
      <line class="bp-dim" x1="${f(engineX)}" y1="68" x2="${f(engineX)}" y2="${groundY + 12}"/>

      <!-- Ground Datum + Contact Shadow -->
      <line x1="20" y1="${f(groundY)}" x2="${W - 20}" y2="${f(groundY)}" stroke="rgba(148,163,184,0.34)" stroke-width="1.3"/>
      <ellipse cx="${W / 2}" cy="${f(groundY + 2)}" rx="${f(carPxLen * 0.52)}" ry="6" fill="rgba(0,0,0,0.65)"/>

      <!-- CAD Dimension Lines: Wheelbase, Length, Height -->
      <g stroke="rgba(56,189,248,0.42)" stroke-width="0.95" fill="#7dd3fc" font-family="Consolas, monospace" font-size="10">
        <!-- Wheelbase -->
        <line x1="${f(xRearAxle)}" y1="${f(groundY + 22)}" x2="${f(xFrontAxle)}" y2="${f(groundY + 22)}"/>
        <line x1="${f(xRearAxle)}" y1="${f(groundY + 15)}" x2="${f(xRearAxle)}" y2="${f(groundY + 28)}"/>
        <line x1="${f(xFrontAxle)}" y1="${f(groundY + 15)}" x2="${f(xFrontAxle)}" y2="${f(groundY + 28)}"/>
        <text x="${f((xRearAxle + xFrontAxle) / 2)}" y="${f(groundY + 18)}" text-anchor="middle" stroke="none">ENTRE-EIXOS ${wheelbaseM} m</text>
        <!-- Overall Length -->
        <line x1="${f(xRearEnd)}" y1="${f(groundY + 46)}" x2="${f(xFrontEnd)}" y2="${f(groundY + 46)}"/>
        <line x1="${f(xRearEnd)}" y1="${f(groundY + 39)}" x2="${f(xRearEnd)}" y2="${f(groundY + 52)}"/>
        <line x1="${f(xFrontEnd)}" y1="${f(groundY + 39)}" x2="${f(xFrontEnd)}" y2="${f(groundY + 52)}"/>
        <text x="${f((xRearEnd + xFrontEnd) / 2)}" y="${f(groundY + 42)}" text-anchor="middle" stroke="none">COMPRIMENTO TOTAL ${lengthM} m</text>
        <!-- Height Indicator -->
        <line x1="${f(xRearEnd - 18)}" y1="${f(yRoof)}" x2="${f(xRearEnd - 18)}" y2="${f(groundY)}"/>
        <line x1="${f(xRearEnd - 24)}" y1="${f(yRoof)}" x2="${f(xRearEnd - 10)}" y2="${f(yRoof)}"/>
        <text x="${f(xRearEnd - 24)}" y="${f((yRoof + groundY) / 2)}" text-anchor="end" stroke="none">${heightM}m</text>
      </g>

      <!-- Layer 1: Cockpit Cutaway -->
      ${cockpitSvg}

      <!-- Layer 2: Chassis & Fuel/Battery -->
      <g class="${subClass('chassis')}" data-subsystem="chassis" style="opacity:${subOpacity('chassis')}; cursor:pointer">
        ${chassisSvg}
      </g>

      <!-- Layer 3: Exhaust Routing -->
      <g class="${subClass('exhaust')}" data-subsystem="exhaust" style="opacity:${subOpacity('exhaust')}; cursor:pointer">
        ${exhaustSvg}
      </g>

      <!-- Layer 4: Cooling & Intercooler -->
      <g class="${subClass('cooling')}" data-subsystem="cooling" style="opacity:${subOpacity('cooling')}; cursor:pointer">
        ${coolingSvg}
      </g>

      <!-- Layer 5: Drivetrain & Gearbox Cutaway -->
      <g class="${subClass('drivetrain')}" data-subsystem="drivetrain" style="opacity:${subOpacity('drivetrain')}; cursor:pointer">
        ${drivetrainSvg}
      </g>

      <!-- Layer 6: Precision Cutaway Engine / Electric Drive -->
      <g class="${subClass('engine')}" data-subsystem="engine" style="opacity:${subOpacity('engine')}; cursor:pointer">
        ${engineSvg}
      </g>

      <!-- Layer 7: Multi-Link Coilover Suspension -->
      <g class="${subClass('suspension')}" data-subsystem="suspension" style="opacity:${subOpacity('suspension')}; cursor:pointer">
        ${renderSuspensionUnit(xRearAxle)}
        ${renderSuspensionUnit(xFrontAxle)}
      </g>

      <!-- Layer 8: Ghosted CAD Body Contour & Cut-Line -->
      <g pointer-events="none">
        <path d="${bodyPath}" fill="url(#paintCad)" stroke="${tintHex(color, 1.38)}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="${glassPath}" fill="rgba(186,230,253,0.08)" stroke="rgba(224,242,254,0.38)" stroke-width="1.2"/>
        ${spoilerSvg}
        <!-- Dashed mechanical peel boundary around engine bay -->
        <rect x="${f(engLeft - 14)}" y="${f(engTop - 8)}" width="${f(engW + 28)}" height="${f(engBaseY - engTop + 14)}" rx="8"
              fill="none" stroke="rgba(148,163,184,0.35)" stroke-width="1" stroke-dasharray="4 3"/>
        <ellipse cx="${f(xFrontEnd - 12)}" cy="${f(lerp(yNose, yHood, 0.45))}" rx="9" ry="3.8" fill="#e0f2fe" opacity="0.72"/>
        <rect x="${f(xRearEnd + 5)}" y="${f(lerp(yDeck, rideY, 0.25))}" width="8" height="11" rx="2" fill="#ef4444" opacity="0.72"/>
      </g>

      <!-- Layer 9: Ghosted Rims + Cross-Drilled Brake Discs + Calipers -->
      ${renderWheelAndBrake(xRearAxle)}
      ${renderWheelAndBrake(xFrontAxle)}

      <!-- Layer 10: Interactive Numbered Leader Callouts -->
      ${calloutsSvg}

      <!-- Header CAD Title Block -->
      <rect x="16" y="16" width="380" height="44" rx="5" fill="rgba(5,7,11,0.86)" stroke="rgba(100,116,139,0.42)" stroke-width="1"/>
      <text x="26" y="33" fill="#38bdf8" font-family="Consolas, monospace" font-size="11" font-weight="700" letter-spacing="1.4">AUTO3D CAD // CORTE MECÂNICO LONGITUDINAL</text>
      <text x="26" y="49" fill="#94a3b8" font-family="Consolas, monospace" font-size="10">${(car.brand || '').toUpperCase()} ${(car.model || '').toUpperCase()} • ${(car.engine || '').toUpperCase()}</text>

      <!-- Top-Right Projection Spec Box -->
      <rect x="${W - 252}" y="16" width="236" height="44" rx="5" fill="rgba(5,7,11,0.86)" stroke="rgba(100,116,139,0.42)" stroke-width="1"/>
      <text x="${W - 242}" y="33" fill="#cbd5e1" font-family="Consolas, monospace" font-size="9.5">SECÇÃO A-A · PROJ. ORTOGONAL LAT.</text>
      <text x="${W - 242}" y="49" fill="#64748b" font-family="Consolas, monospace" font-size="9.5">UNIDADE: METROS · HATCH DIN ISO 128</text>
    </svg>
  `;
}
  return renderAutopsySvg;
})();
"""

SHOWROOM_APP_JS = r"""
(function () {
const BODY_STYLE_LABELS = {
  hypercar_aero: 'Hipercarro Aerodinâmico',
  wedge_supercar: 'Supercarro Cunha',
  porsche_gt: 'GT Motor Traseiro',
  front_gt: 'GT Capot Longo',
  muscle_coupe: 'Muscle Coupé',
  jdm_coupe: 'Coupé Desportivo JDM',
  sedan_sport: 'Berlina Desportiva',
  hot_hatch: 'Citadino / Hot-Hatch',
  suv_boxy: 'Todo-o-Terreno 4x4',
  suv_sport: 'Super-SUV',
  classic_gt: 'GT Clássico',
  classic_roadster: 'Roadster Aberto',
  wagon_estate: 'Carrinha Familiar',
  van_passenger: 'Carrinha Passageiros / Van',
  van_cargo: 'Carrinha Furgão (Comercial)',
  cyber_wedge: 'Exoesqueleto Poligonal',
  pickup: 'Pick-up 4x4',
};

const DOOR_TYPE_LABELS = {
  standard: 'Portas Normais',
  scissor: 'Portas Tesoura / Diédricas',
  gullwing: 'Portas Asa de Gaivota',
};

const state = {
  allCars: [],
  filteredCars: [],
  activeCar: null,
  activeCarObj: null,
  apiConnected: false,
  filters: {
    q: '',
    category: 'Todos',
    brand: 'Todas',
    drivetrain: 'Todas',
    sort: 'hp_desc',
  },
  toggles: {
    turntable: true,
    doorsOpen: false,
    hoodOpen: false,
    lightsOn: false,
    popupsUp: false,
    wheelsSpin: false,
    wireframe: false,
  },
  autopsy: {
    active: false,
    explode: 0.75,
    subsystem: 'all',
  },
  anim: {
    doorProgress: 0,
    hoodProgress: 0,
    explodeProgress: 0,
    popupProgress: 0,
    wheelPhase: 0,
    crankAngle: 0,
    kinTime: 0,
    camAnim: null,
  },
  paintOverride: {
    color: null,
    finish: null,
  },
  stats: {
    max_hp: 1914,
    max_speed: 500,
    best_accel: 1.81,
  },
};

// DOM References
const dom = {
  workspace: document.querySelector('.workspace'),
  canvasHost: document.getElementById('canvasHost'),
  viewportStatus: document.getElementById('viewportStatus'),
  dbCountBadge: document.getElementById('dbCountBadge'),
  searchInput: document.getElementById('searchInput'),
  categoryChips: document.getElementById('categoryChips'),
  brandFilter: document.getElementById('brandFilter'),
  drivetrainFilter: document.getElementById('drivetrainFilter'),
  sortSelect: document.getElementById('sortSelect'),
  visibleCountLabel: document.getElementById('visibleCountLabel'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  carList: document.getElementById('carList'),
  heroCategory: document.getElementById('heroCategory'),
  heroYear: document.getElementById('heroYear'),
  heroCountry: document.getElementById('heroCountry'),
  heroDrivetrain: document.getElementById('heroDrivetrain'),
  heroTitle: document.getElementById('heroTitle'),
  heroEngine: document.getElementById('heroEngine'),
  heroDesc: document.getElementById('heroDesc'),
  paintSwatches: document.getElementById('paintSwatches'),
  customColorPicker: document.getElementById('customColorPicker'),
  finishSelect: document.getElementById('finishSelect'),
  toggleTurntableBtn: document.getElementById('toggleTurntableBtn'),
  toggleDoorsBtn: document.getElementById('toggleDoorsBtn'),
  toggleHoodBtn: document.getElementById('toggleHoodBtn'),
  toggleAutopsyBtn: document.getElementById('toggleAutopsyBtn'),
  toggleLightsBtn: document.getElementById('toggleLightsBtn'),
  togglePopupsBtn: document.getElementById('togglePopupsBtn'),
  toggleDriveBtn: document.getElementById('toggleDriveBtn'),
  toggleWireframeBtn: document.getElementById('toggleWireframeBtn'),
  toggleGarageBtn: document.getElementById('toggleGarageBtn'),
  togglePerfModeBtn: document.getElementById('togglePerfModeBtn'),
  studioThemeSelect: document.getElementById('studioThemeSelect'),
  autopsyPanel: document.getElementById('autopsyPanel'),
  autopsySubtitle: document.getElementById('autopsySubtitle'),
  expandAutopsySvgBtn: document.getElementById('expandAutopsySvgBtn'),
  closeAutopsyBtn: document.getElementById('closeAutopsyBtn'),
  autopsyExplodeVal: document.getElementById('autopsyExplodeVal'),
  autopsyExplodeSlider: document.getElementById('autopsyExplodeSlider'),
  autopsySubsystemChips: document.getElementById('autopsySubsystemChips'),
  autopsySvgHost: document.getElementById('autopsySvgHost'),
  autopsyDetailsHost: document.getElementById('autopsyDetailsHost'),
  autopsySvgModal: document.getElementById('autopsySvgModal'),
  autopsyModalTitle: document.getElementById('autopsyModalTitle'),
  autopsyModalSub: document.getElementById('autopsyModalSub'),
  autopsySvgModalHost: document.getElementById('autopsySvgModalHost'),
  autopsyModalDetailsHost: document.getElementById('autopsyModalDetailsHost'),
  specHp: document.getElementById('specHp'),
  specAccel: document.getElementById('specAccel'),
  specSpeed: document.getElementById('specSpeed'),
  specTorque: document.getElementById('specTorque'),
  specWeight: document.getElementById('specWeight'),
  specPrice: document.getElementById('specPrice'),
  barHpVal: document.getElementById('barHpVal'),
  barHpFill: document.getElementById('barHpFill'),
  barAccelVal: document.getElementById('barAccelVal'),
  barAccelFill: document.getElementById('barAccelFill'),
  barSpeedVal: document.getElementById('barSpeedVal'),
  barSpeedFill: document.getElementById('barSpeedFill'),
  barPwrVal: document.getElementById('barPwrVal'),
  barPwrFill: document.getElementById('barPwrFill'),
  specEngineFull: document.getElementById('specEngineFull'),
  specTrans: document.getElementById('specTrans'),
  specDriveFull: document.getElementById('specDriveFull'),
  specLength: document.getElementById('specLength'),
  specWidth: document.getElementById('specWidth'),
  specHeight: document.getElementById('specHeight'),
  specBodyType: document.getElementById('specBodyType'),
  openCreateCarBtn: document.getElementById('openCreateCarBtn'),
  specActionsBox: document.getElementById('specActionsBox'),
  editDesignBtn: document.getElementById('editDesignBtn'),
  attachGlbInput: document.getElementById('attachGlbInput'),
  rotateRealModelBtn: document.getElementById('rotateRealModelBtn'),
  deleteCustomCarBtn: document.getElementById('deleteCustomCarBtn'),
  carActionStatus: document.getElementById('carActionStatus'),
  createCarModal: document.getElementById('createCarModal'),
  designerModalTitle: document.getElementById('designerModalTitle'),
  createCarForm: document.getElementById('createCarForm'),
  newCarGlbInput: document.getElementById('newCarGlbInput'),
  newCarBrand: document.getElementById('newCarBrand'),
  newCarModel: document.getElementById('newCarModel'),
  newCarYear: document.getElementById('newCarYear'),
  newCarCategory: document.getElementById('newCarCategory'),
  newCarEngine: document.getElementById('newCarEngine'),
  newCarHp: document.getElementById('newCarHp'),
  newCarSpeed: document.getElementById('newCarSpeed'),
  newCarAccel: document.getElementById('newCarAccel'),
  newCarWeight: document.getElementById('newCarWeight'),
  newCarDrivetrain: document.getElementById('newCarDrivetrain'),
  newCarBodyStyle: document.getElementById('newCarBodyStyle'),
  newCarDoorType: document.getElementById('newCarDoorType'),
  newCarColor: document.getElementById('newCarColor'),
  newCarFinish: document.getElementById('newCarFinish'),
  newCarDesc: document.getElementById('newCarDesc'),
  designLength: document.getElementById('designLength'),
  designWidth: document.getElementById('designWidth'),
  designHeight: document.getElementById('designHeight'),
  designClearance: document.getElementById('designClearance'),
  designNoseHeight: document.getElementById('designNoseHeight'),
  designHoodHeight: document.getElementById('designHoodHeight'),
  designCabStart: document.getElementById('designCabStart'),
  designCabEnd: document.getElementById('designCabEnd'),
  designWheelR: document.getElementById('designWheelR'),
  valLength: document.getElementById('valLength'),
  valWidth: document.getElementById('valWidth'),
  valHeight: document.getElementById('valHeight'),
  valClearance: document.getElementById('valClearance'),
  valNoseHeight: document.getElementById('valNoseHeight'),
  valHoodHeight: document.getElementById('valHoodHeight'),
  valCabStart: document.getElementById('valCabStart'),
  valCabEnd: document.getElementById('valCabEnd'),
  valWheelR: document.getElementById('valWheelR'),
  designHeadlights: document.getElementById('designHeadlights'),
  designTaillights: document.getElementById('designTaillights'),
  designGrille: document.getElementById('designGrille'),
  designSpokeStyle: document.getElementById('designSpokeStyle'),
  designSpoiler: document.getElementById('designSpoiler'),
  designIntake: document.getElementById('designIntake'),
  designExhaust: document.getElementById('designExhaust'),
  designCaliperColor: document.getElementById('designCaliperColor'),
  designStripeColor: document.getElementById('designStripeColor'),
  designHasStripes: document.getElementById('designHasStripes'),
  designHasSpareTire: document.getElementById('designHasSpareTire'),
  designHasPopups: document.getElementById('designHasPopups'),
  designHasRollcage: document.getElementById('designHasRollcage'),
  createCarStatus: document.getElementById('createCarStatus'),
  submitCreateCarBtn: document.getElementById('submitCreateCarBtn'),
};

// Three.js Globals
let renderer, scene, camera, controls, studio;

function initThree() {
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(window.__perfMode?.isEnabled() ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(dom.canvasHost.clientWidth || 800, dom.canvasHost.clientHeight || 600);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    dom.canvasHost.appendChild(renderer.domElement);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(
      42,
      (dom.canvasHost.clientWidth || 800) / (dom.canvasHost.clientHeight || 600),
      0.1,
      100
    );
    camera.position.set(4.1, 1.85, 4.6);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.0;
    controls.maxDistance = 11.8;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.target.set(0, 0.58, 0);
    controls.autoRotate = state.toggles.turntable;
    controls.autoRotateSpeed = 0.85;

    // Pause camera preset lerp if user starts dragging manually
    controls.addEventListener('start', () => {
      state.anim.camAnim = null;
    });

    studio = createStudioEnvironment(renderer, scene);

    const resizeObserver = new ResizeObserver(() => {
      const w = dom.canvasHost.clientWidth;
      const h = dom.canvasHost.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(dom.canvasHost);

    startAnimationLoop();
  } catch (err) {
    console.error('WebGL Error:', err);
    dom.viewportStatus.hidden = false;
    dom.viewportStatus.textContent =
      'Não foi possível inicializar o motor WebGL 3D neste navegador. Verifique se a aceleração de hardware está ativa.';
  }
}

function disposeObject3D(obj) {
  if (!obj) return;
  obj.traverse((child) => {
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      if (Array.isArray(child.material)) {
        child.material.forEach((m) => m.dispose());
      } else {
        child.material.dispose();
      }
    }
  });
}

function setCameraPreset(presetName) {
  if (!camera || !controls) return;
  const b = state.activeCarObj?.userData?.bounds || { length: 4.6, width: 1.9, height: 1.3 };
  const pt = state.activeCarObj?.userData?.autopsy?.powertrain;
  const span = Math.max(b.length, b.width * 1.6);

  let pos, target;
  switch (presetName) {
    case 'side':
      pos = new THREE.Vector3(span * 1.15, b.height * 0.72, 0.1);
      target = new THREE.Vector3(0, b.height * 0.45, 0);
      break;
    case 'rear':
      pos = new THREE.Vector3(-span * 0.65, b.height * 1.0, -span * 0.92);
      target = new THREE.Vector3(0, b.height * 0.48, -0.2);
      break;
    case 'top':
      pos = new THREE.Vector3(0.01, span * 1.32, 0.05);
      target = new THREE.Vector3(0, 0.35, 0);
      break;
    case 'wheel':
      pos = new THREE.Vector3(b.width * 1.15, 0.56, b.length * 0.34);
      target = new THREE.Vector3(b.width * 0.35, 0.34, b.length * 0.25);
      break;
    case 'interior':
      pos = new THREE.Vector3(b.width * 0.68, b.height * 1.06, -0.15);
      target = new THREE.Vector3(b.width * 0.14, b.height * 0.56, 0.25);
      break;
    case 'engine': {
      const ez = pt ? pt.engineZ : 0;
      if (pt?.isEV) {
        pos = new THREE.Vector3(b.width * 0.85, b.height * 1.05, -b.length * 0.36);
        target = new THREE.Vector3(0, 0.35, -b.length * 0.12);
      } else if (pt?.layout === 'mid' || pt?.layout === 'rear') {
        pos = new THREE.Vector3(b.width * 0.72, b.height * 1.02, ez - 0.68);
        target = new THREE.Vector3(0, b.height * 0.48, ez);
      } else {
        pos = new THREE.Vector3(b.width * 0.72, b.height * 1.02, ez + 0.68);
        target = new THREE.Vector3(0, b.height * 0.52, ez);
      }
      break;
    }
    case 'threeQuarter':
    default:
      pos = new THREE.Vector3(span * 0.85, b.height * 1.12 + 0.35, span * 0.94);
      target = new THREE.Vector3(0, b.height * 0.45, 0);
      break;
  }

  state.anim.camAnim = {
    startPos: camera.position.clone(),
    endPos: pos,
    startTarget: controls.target.clone(),
    endTarget: target,
    progress: 0,
  };

  document.querySelectorAll('.cam-btn[data-cam]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.cam === presetName);
  });
}

function focusCameraOnSubsystem(subsys) {
  if (!camera || !controls || !state.activeCarObj) return;
  const b = state.activeCarObj.userData.bounds || { length: 4.6, width: 1.9, height: 1.3 };
  const pt = state.activeCarObj.userData.autopsy?.powertrain;
  const span = Math.max(b.length, b.width * 1.6);

  if (subsys === 'engine') return setCameraPreset('engine');
  if (subsys === 'suspension') return setCameraPreset('wheel');
  if (subsys === 'all' || !pt) return setCameraPreset('threeQuarter');

  let pos, target;
  if (subsys === 'cooling') {
    pos = new THREE.Vector3(b.width * 0.78, b.height * 0.72, pt.zMax + 0.85);
    target = new THREE.Vector3(0, 0.36, pt.radiatorZ);
  } else if (subsys === 'drivetrain') {
    pos = new THREE.Vector3(span * 0.92, b.height * 0.62, 0.05);
    target = new THREE.Vector3(0, 0.32, (pt.zFront + pt.zRear) * 0.35);
  } else if (subsys === 'exhaust') {
    pos = new THREE.Vector3(b.width * 0.88, b.height * 0.55, pt.zMin - 0.85);
    target = new THREE.Vector3(0, 0.28, pt.zRear);
  } else {
    // chassis
    pos = new THREE.Vector3(span * 0.82, b.height * 1.18, span * 0.62);
    target = new THREE.Vector3(0, 0.32, 0);
  }

  state.anim.camAnim = {
    startPos: camera.position.clone(),
    endPos: pos,
    startTarget: controls.target.clone(),
    endTarget: target,
    progress: 0,
  };
}

function startAnimationLoop() {
  const clock = new THREE.Clock();

  function tick() {
    requestAnimationFrame(tick);
    const dt = Math.min(clock.getDelta(), 0.05);

    // Smooth camera preset transition
    if (state.anim.camAnim) {
      const anim = state.anim.camAnim;
      anim.progress = Math.min(1, anim.progress + dt * 2.8);
      const t = 1 - Math.pow(1 - anim.progress, 3);
      camera.position.lerpVectors(anim.startPos, anim.endPos, t);
      controls.target.lerpVectors(anim.startTarget, anim.endTarget, t);
      if (anim.progress >= 1) state.anim.camAnim = null;
    }

    const carObj = state.activeCarObj;
    if (carObj) {
      const ud = carObj.userData;

      // Doors animation
      const doorTarget = state.toggles.doorsOpen ? 1 : 0;
      state.anim.doorProgress += (doorTarget - state.anim.doorProgress) * Math.min(1, dt * 6.5);
      const dOpen = state.anim.doorProgress;
      for (const d of ud.doors) {
        if (d.type === 'gullwing') {
          d.pivot.rotation.z = d.side * dOpen * 1.24;
        } else if (d.type === 'scissor') {
          d.pivot.rotation.x = dOpen * 1.02;
          d.pivot.rotation.y = -d.side * dOpen * 0.24;
        } else {
          d.pivot.rotation.y = -d.side * dOpen * 0.96;
        }
      }

      // Hood & Engine Cover Animation
      const hoodTarget = state.toggles.hoodOpen ? 1 : 0;
      state.anim.hoodProgress += (hoodTarget - state.anim.hoodProgress) * Math.min(1, dt * 6.5);
      const hOpen = state.anim.hoodProgress;
      const pt = ud.autopsy?.powertrain;
      if (ud.hoodPivot) {
        const openFront = !pt || pt.layout === 'front' || pt.isEV || !ud.rearDeckPivot;
        const factor = openFront ? hOpen : hOpen * 0.35;
        ud.hoodPivot.rotation.x = ud.frontClamshell ? factor * 0.72 : -factor * 0.88;
      }
      if (ud.rearDeckPivot) {
        const openRear = pt && (pt.layout === 'mid' || pt.layout === 'rear');
        const factor = openRear ? hOpen : hOpen * 0.35;
        ud.rearDeckPivot.rotation.x = factor * 0.88;
      }

      // Exploded View Animation
      const expTarget = state.autopsy.active ? state.autopsy.explode : 0;
      state.anim.explodeProgress += (expTarget - state.anim.explodeProgress) * Math.min(1, dt * 6.0);
      const exp = state.anim.explodeProgress;
      if (ud.explodeTargets) {
        for (const obj of ud.explodeTargets) {
          if (obj.userData.basePos && obj.userData.explodeOffset) {
            obj.position.copy(obj.userData.basePos).addScaledVector(obj.userData.explodeOffset, exp);
          }
        }
      }

      // Pop-up headlights animation
      const popTarget = state.toggles.popupsUp ? 1 : 0;
      state.anim.popupProgress += (popTarget - state.anim.popupProgress) * Math.min(1, dt * 8.0);
      for (const pod of ud.popups) {
        pod.rotation.x = -state.anim.popupProgress * 0.56;
      }

      // Headlight beams & emissive brightness
      const lightsActive = state.toggles.lightsOn;
      for (const spot of ud.headlightLights) {
        spot.intensity += ((lightsActive ? 14 : 0) - spot.intensity) * Math.min(1, dt * 9);
      }
      ud.headlightMat.emissiveIntensity = lightsActive ? 3.2 : 0.7;
      ud.drlMat.emissiveIntensity = lightsActive ? 3.6 : 1.2;
      ud.taillightMat.emissiveIntensity = lightsActive ? 2.8 : 1.1;

      // Gentle automatic internal kinematics while inspecting exploded Autopsy view
      if (state.autopsy.active && ud.autopsy?.updateKinematics) {
        const kDt = dt * 0.72;
        state.anim.crankAngle += kDt * 18.0;
        state.anim.kinTime += kDt;
        ud.autopsy.updateKinematics(state.anim.crankAngle, kDt, state.anim.kinTime);
      }

      // Spinning wheels + driveshafts + gentle steering oscillation
      if (state.toggles.wheelsSpin) {
        state.anim.wheelPhase += dt * 4.5;
        for (const sg of ud.wheels.spinGroups) {
          sg.rotation.x += dt * 7.2;
        }
        if (ud.autopsy?.spinDriveshafts) {
          for (const ds of ud.autopsy.spinDriveshafts) {
            ds.rotation.y += dt * 11.0;
          }
        }
        const steerAngle = Math.sin(state.anim.wheelPhase * 0.55) * 0.34;
        for (const fg of ud.wheels.frontSteerGroups) {
          fg.rotation.y = steerAngle;
        }
      } else {
        for (const fg of ud.wheels.frontSteerGroups) {
          fg.rotation.y += (0 - fg.rotation.y) * Math.min(1, dt * 6);
        }
      }
    }

    controls.update();
    if (studio && typeof studio.update === 'function') {
      studio.update(camera);
    }
    renderer.render(scene, camera);
  }

  tick();
}

// =========================================================================
// DATA LOADING & FILTERING
// =========================================================================
const CUSTOM_CARS_LS_KEY = 'auto3d_custom_cars_v1';

function readLocalCustomCars() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CUSTOM_CARS_LS_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function writeLocalCustomCars(list) {
  try {
    localStorage.setItem(CUSTOM_CARS_LS_KEY, JSON.stringify(list));
  } catch (_) {}
}

function setActionStatus(el, message, isError = false) {
  if (!el) return;
  if (!message) {
    el.hidden = true;
    el.textContent = '';
    el.classList.remove('error');
    return;
  }
  el.hidden = false;
  el.textContent = message;
  el.classList.toggle('error', isError);
}

async function loadDatabase(selectCarId = null) {
  const embedded = Array.isArray(window.__EMBEDDED_CARS__) ? window.__EMBEDDED_CARS__ : [];
  let loadedFromApi = false;
  if (window.location.protocol !== 'file:') {
    try {
      const [filtersRes, carsRes, modelsRes] = await Promise.all([
        fetch('/api/filters'),
        fetch('/api/cars'),
        fetch('/api/models').catch(() => null),
      ]);
      if (filtersRes.ok && carsRes.ok) {
        const filtersData = await filtersRes.json();
        const carsData = await carsRes.json();
        if (modelsRes && modelsRes.ok) {
          const modelsData = await modelsRes.json();
          if (modelsData && typeof modelsData.models === 'object') {
            window.__CAR_MODELS__ = modelsData.models;
          }
        }
        state.apiConnected = true;
        state.allCars = carsData.cars;
        state.stats = filtersData.stats;
        populateFilterControls(filtersData);
        dom.dbCountBadge.textContent = `${state.allCars.length} Modelos • Python`;
        loadedFromApi = true;
      }
    } catch (_) {}
  }
  if (!loadedFromApi) {
    state.apiConnected = false;
    const localCustom = readLocalCustomCars();
    const seen = new Set(embedded.map((c) => c.id));
    state.allCars = [...embedded, ...localCustom.filter((c) => c && c.id && !seen.has(c.id))];
    if (window.__EMBEDDED_STATS__) state.stats = window.__EMBEDDED_STATS__;
    populateFilterControlsFromLocal(state.allCars);
    dom.dbCountBadge.textContent = `${state.allCars.length} Modelos • HTML`;
  }

  applyFilters();
  const target = (selectCarId && state.allCars.find((c) => c.id === selectCarId)) || state.filteredCars[0];
  if (target) {
    selectCar(target);
  } else {
    clearActiveCarView();
  }
}

function populateFilterControls(filtersData) {
  renderCategoryChips([
    { name: 'Todos', count: state.allCars.length },
    ...filtersData.categories,
  ]);

  dom.brandFilter.innerHTML = '<option value="Todas">Todas as Marcas</option>';
  for (const b of filtersData.brands) {
    const opt = document.createElement('option');
    opt.value = b.name;
    opt.textContent = `${b.name} (${b.count})`;
    dom.brandFilter.appendChild(opt);
  }

  dom.drivetrainFilter.innerHTML = '<option value="Todas">Tração: Todas</option>';
  for (const d of filtersData.drivetrains) {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = `Tração: ${d}`;
    dom.drivetrainFilter.appendChild(opt);
  }
}

function populateFilterControlsFromLocal(cars) {
  const catMap = new Map();
  const brandMap = new Map();
  const driveSet = new Set();
  for (const c of cars) {
    catMap.set(c.category, (catMap.get(c.category) || 0) + 1);
    brandMap.set(c.brand, (brandMap.get(c.brand) || 0) + 1);
    driveSet.add(c.drivetrain);
  }
  populateFilterControls({
    categories: [...catMap.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
    brands: [...brandMap.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name)),
    drivetrains: [...driveSet].sort(),
  });
}

function renderCategoryChips(categories) {
  dom.categoryChips.innerHTML = '';
  for (const cat of categories) {
    const btn = document.createElement('button');
    btn.className = 'chip' + (state.filters.category === cat.name ? ' active' : '');
    btn.textContent = `${cat.name} (${cat.count})`;
    btn.addEventListener('click', () => {
      state.filters.category = cat.name;
      renderCategoryChips(categories);
      applyFilters();
    });
    dom.categoryChips.appendChild(btn);
  }
}

function applyFilters() {
  const { q, category, brand, drivetrain, sort } = state.filters;
  const query = q.trim().toLowerCase();

  let list = state.allCars.filter((car) => {
    if (category !== 'Todos' && car.category !== category) return false;
    if (brand !== 'Todas' && car.brand !== brand) return false;
    if (drivetrain !== 'Todas' && car.drivetrain !== drivetrain) return false;
    if (query) {
      const hay = `${car.brand} ${car.model} ${car.year} ${car.engine} ${car.country} ${car.category}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const sorters = {
    hp_desc: (a, b) => b.horsepower - a.horsepower || b.year - a.year,
    hp_asc: (a, b) => a.horsepower - b.horsepower,
    accel_asc: (a, b) => a.zero_to_100 - b.zero_to_100,
    speed_desc: (a, b) => b.top_speed_kmh - a.top_speed_kmh,
    year_desc: (a, b) => b.year - a.year || b.horsepower - a.horsepower,
    year_asc: (a, b) => a.year - b.year || b.horsepower - a.horsepower,
    price_desc: (a, b) => b.price_eur - a.price_eur,
    name_asc: (a, b) => `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`),
  };
  list.sort(sorters[sort] || sorters.hp_desc);

  state.filteredCars = list;
  renderCarList();

  const hasFilter = query || category !== 'Todos' || brand !== 'Todas' || drivetrain !== 'Todas';
  dom.resetFiltersBtn.hidden = !hasFilter;
  dom.visibleCountLabel.textContent = `${list.length} de ${state.allCars.length} modelos`;
}

function renderCarList() {
  dom.carList.innerHTML = '';
  if (state.allCars.length === 0) {
    const emptyBox = document.createElement('div');
    emptyBox.className = 'empty-catalog-card';
    emptyBox.innerHTML = `
      <h3>Base de Dados Vazia</h3>
      <p>Ainda não tens veículos guardados. Cria carros, carrinhas, pick-ups ou carrega modelos <code>.glb</code>.</p>
      <button type="button" class="action-btn primary">+ Criar Primeiro Veículo</button>
    `;
    emptyBox.querySelector('button').addEventListener('click', () => {
      dom.openCreateCarBtn?.click();
    });
    dom.carList.appendChild(emptyBox);
    return;
  }

  if (state.filteredCars.length === 0) {
    const empty = document.createElement('div');
    empty.style.padding = '24px 12px';
    empty.style.textAlign = 'center';
    empty.style.color = 'var(--text-secondary)';
    empty.textContent = 'Nenhum veículo corresponde aos filtros atuais.';
    dom.carList.appendChild(empty);
    return;
  }

  for (const car of state.filteredCars) {
    const btn = document.createElement('button');
    btn.className = 'car-card' + (state.activeCar?.id === car.id ? ' active' : '');
    btn.dataset.id = car.id;
    btn.innerHTML = `
      <span class="car-swatch-bar" style="background:${car.default_color}"></span>
      <div class="car-card-main">
        <div class="car-card-brand">
          <span>${car.brand} • ${car.year}</span>
          ${car.is_custom ? '<span class="custom-tag">Novo</span>' : ''}
        </div>
        <div class="car-card-model">${car.model}</div>
        <div class="car-card-sub">${car.category} • ${car.drivetrain}</div>
      </div>
      <div class="car-card-metrics">
        <span class="car-card-hp">${car.horsepower} cv</span>
        <span class="car-card-accel">${car.zero_to_100.toFixed(1)}s</span>
      </div>
    `;
    btn.addEventListener('click', () => selectCar(car));
    dom.carList.appendChild(btn);
  }
}

// =========================================================================
// SELECT & RENDER CAR IN 3D
// =========================================================================
function mountCarObject(obj) {
  if (!scene || !obj) return;
  if (state.activeCarObj) {
    scene.remove(state.activeCarObj);
    disposeObject3D(state.activeCarObj);
  }
  state.activeCarObj = obj;
  if (dom.rotateRealModelBtn) {
    dom.rotateRealModelBtn.hidden = !obj.userData?.isRealModel;
  }
  if (state.toggles.wireframe) {
    applyWireframeMode(true);
  }
  scene.add(state.activeCarObj);
  applyAutopsy3D();
}

function loadRealModelIfAvailable(car) {
  if (!car || !scene || state.autopsy.active) return;
  const cfg = window.__CAR_MODELS__?.[car.id];
  if (!cfg || !cfg.url) return;
  if (window.location.protocol === 'file:' && !cfg.url.startsWith('blob:')) return;

  const loadCfg = cfg._v && !cfg.url.startsWith('blob:') ? { ...cfg, url: `${cfg.url}?v=${cfg._v}` } : cfg;
  const token = ++RealCarModels.token;
  buildRealCarModel(car, loadCfg)
    .then((root) => {
      if (token !== RealCarModels.token || state.activeCar !== car || state.autopsy.active) {
        disposeObject3D(root);
        return;
      }
      mountCarObject(root);
      if (cfg.author) {
        const lic = cfg.license ? ` (${cfg.license})` : '';
        dom.heroDesc.textContent = `${car.description} — Modelo 3D: ${cfg.author}${lic}`;
      }
    })
    .catch((err) => {
      console.warn(`Falha ao carregar modelo glTF de ${car.id}, mantendo procedural:`, err);
      if (token === RealCarModels.token && state.activeCar === car) {
        setActionStatus(dom.carActionStatus, 'Não foi possível carregar o .glb (verifica se não usa compressão Draco).', true);
      }
    });
}

function buildSafeCarMesh(car) {
  try {
    if (dom.viewportStatus && !dom.viewportStatus.hidden) {
      dom.viewportStatus.hidden = true;
    }
    return buildCarModel(car);
  } catch (err) {
    console.error('Erro ao construir modelo 3D:', err);
    if (dom.viewportStatus) {
      dom.viewportStatus.hidden = false;
      dom.viewportStatus.textContent = `Erro no gerador 3D: ${err?.message || err}`;
    }
    return null;
  }
}

function getStarterPrototypeCar() {
  const templates = window.__STYLE_TEMPLATES__ || {};
  const baseGeo = templates.wedge_supercar || {
    body_style: 'wedge_supercar',
    length: 4.50,
    width: 1.96,
    height: 1.20,
    front_overhang: 0.96,
    rear_overhang: 0.95,
    ground_clearance: 0.11,
    nose_height: 0.44,
    hood_height: 0.68,
    beltline_height: 0.80,
    cabin_start: 0.59,
    cabin_end: 0.25,
    cabin_width_ratio: 0.72,
    rear_deck_height: 0.82,
    wheel_radius: 0.34,
    wheel_width: 0.30,
    spoke_style: 'twin_5',
    spoiler_type: 'active_wing',
    headlight_style: 'sleek_led',
    taillight_style: 'bar_futuristic',
    grille_style: 'splitter_wide',
    exhaust_style: 'quad_round',
    intake_style: 'side_channel',
    roof_type: 'coupe',
    door_type: 'scissor',
  };
  return {
    id: '__starter_prototype__',
    brand: 'Protótipo',
    model: 'Base 3D (Sem Guardar)',
    year: 2025,
    category: 'Pré-visualização 3D',
    country: 'Auto3D',
    engine: 'Base Procedural 3D',
    horsepower: 650,
    torque_nm: 715,
    zero_to_100: 3.1,
    top_speed_kmh: 315,
    drivetrain: 'AWD',
    transmission: '7-vel. Dupla Embraiagem',
    weight_kg: 1480,
    price_eur: 85000,
    description: 'Base de dados vazia. Roda o modelo 3D livremente ou clica em "+ Criar Veículo" para desenhar carros, carrinhas ou importar um .glb e guardar.',
    default_color: '#0e579b',
    paint_finish: 'metallic',
    palette: [
      { name: 'Azul Estúdio', hex: '#0e579b', finish: 'metallic' },
      { name: 'Prata Glaciar', hex: '#d8e0ea', finish: 'metallic' },
      { name: 'Vermelho Corsa', hex: '#d90429', finish: 'solid' },
      { name: 'Preto Carbono', hex: '#1b1f27', finish: 'matte' },
    ],
    interior_color: '#1e2026',
    caliper_color: '#38bdf8',
    geometry: { ...baseGeo, body_style: baseGeo.body_style || 'wedge_supercar' },
    is_custom: 0,
  };
}

function clearActiveCarView() {
  RealCarModels.token++;
  state.activeCar = null;
  const starter = getStarterPrototypeCar();
  state.paintOverride = { color: starter.default_color, finish: starter.paint_finish };
  state.autopsy.active = false;
  if (dom.autopsyPanel) dom.autopsyPanel.hidden = true;
  if (dom.toggleAutopsyBtn) dom.toggleAutopsyBtn.classList.remove('active');

  renderHeroAndSpecs(starter);
  renderPaintSwatches(starter);
  if (dom.specActionsBox) dom.specActionsBox.hidden = true;
  setActionStatus(dom.carActionStatus, '');

  if (scene) {
    const obj = buildSafeCarMesh(starter);
    if (obj) mountCarObject(obj);
  }
}

function renderHeroAndSpecs(car) {
  dom.heroCategory.textContent = car.category;
  dom.heroYear.textContent = car.year;
  dom.heroCountry.textContent = car.country;
  dom.heroDrivetrain.textContent = car.drivetrain;
  dom.heroTitle.textContent = `${car.brand} ${car.model}`;
  dom.heroEngine.textContent = `${car.engine} • ${car.horsepower} cv`;
  dom.heroDesc.textContent = car.description;

  const formatEur = new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  });

  dom.specHp.textContent = `${car.horsepower} cv`;
  dom.specAccel.textContent = `${car.zero_to_100.toFixed(2).replace(/\.00$/, '.0')} s`;
  dom.specSpeed.textContent = `${car.top_speed_kmh} km/h`;
  dom.specTorque.textContent = `${car.torque_nm} Nm`;
  dom.specWeight.textContent = `${car.weight_kg} kg`;
  dom.specPrice.textContent = formatEur.format(car.price_eur);

  const hpPct = Math.min(100, Math.round((car.horsepower / Math.max(1000, state.stats.max_hp || 1000)) * 100));
  const accelPct = Math.min(100, Math.max(12, Math.round((1 - (car.zero_to_100 - 1.7) / 8.5) * 100)));
  const speedPct = Math.min(100, Math.round((car.top_speed_kmh / Math.max(350, state.stats.max_speed || 350)) * 100));
  const pwrRatio = (car.horsepower / (car.weight_kg / 1000)).toFixed(0);
  const pwrPct = Math.min(100, Math.round((Number(pwrRatio) / 1150) * 100));

  dom.barHpVal.textContent = `${car.horsepower} cv`;
  dom.barHpFill.style.width = `${hpPct}%`;
  dom.barAccelVal.textContent = `${car.zero_to_100}s`;
  dom.barAccelFill.style.width = `${accelPct}%`;
  dom.barSpeedVal.textContent = `${car.top_speed_kmh} km/h`;
  dom.barSpeedFill.style.width = `${speedPct}%`;
  dom.barPwrVal.textContent = `${pwrRatio} cv/ton`;
  dom.barPwrFill.style.width = `${pwrPct}%`;

  dom.specEngineFull.textContent = car.engine;
  dom.specTrans.textContent = car.transmission;
  dom.specDriveFull.textContent = car.drivetrain;
  dom.specLength.textContent = `${car.geometry.length.toFixed(2)} m`;
  dom.specWidth.textContent = `${car.geometry.width.toFixed(2)} m`;
  dom.specHeight.textContent = `${car.geometry.height.toFixed(2)} m`;
  dom.specBodyType.textContent = `${BODY_STYLE_LABELS[car.geometry.body_style] || car.geometry.body_style} • ${
    DOOR_TYPE_LABELS[car.geometry.door_type || 'standard']
  }`;
}

function selectCar(car) {
  state.activeCar = car;
  state.paintOverride = { color: car.default_color, finish: car.paint_finish };

  // Reset doors, hood & popups cleanly when switching car
  state.toggles.doorsOpen = false;
  state.toggles.hoodOpen = false;
  state.toggles.popupsUp = Boolean(car.geometry.has_popups && state.toggles.lightsOn);
  state.anim.doorProgress = 0;
  state.anim.hoodProgress = 0;
  state.anim.explodeProgress = state.autopsy.active ? state.autopsy.explode : 0;
  state.anim.popupProgress = state.toggles.popupsUp ? 1 : 0;

  // Highlight active card
  document.querySelectorAll('.car-card').forEach((el) => {
    el.classList.toggle('active', el.dataset.id === car.id);
  });

  renderHeroAndSpecs(car);

  // Update Door Button text & Pop-up button visibility
  const doorLabelMap = {
    gullwing: 'Asas Gaivota',
    scissor: 'Portas Tesoura',
    standard: 'Portas',
  };
  dom.toggleDoorsBtn.textContent = doorLabelMap[car.geometry.door_type || 'standard'];
  dom.toggleDoorsBtn.classList.remove('active');
  dom.toggleHoodBtn.classList.toggle('active', state.toggles.hoodOpen);
  dom.togglePopupsBtn.hidden = !car.geometry.has_popups;
  dom.togglePopupsBtn.classList.toggle('active', state.toggles.popupsUp);

  if (dom.specActionsBox) dom.specActionsBox.hidden = false;
  if (dom.deleteCustomCarBtn) dom.deleteCustomCarBtn.hidden = !car.is_custom;
  if (dom.rotateRealModelBtn) dom.rotateRealModelBtn.hidden = true;
  if (dom.attachGlbInput) dom.attachGlbInput.value = '';
  const hasReal = Boolean(window.__CAR_MODELS__?.[car.id]?.url);
  setActionStatus(dom.carActionStatus, hasReal ? 'Modelo 3D real (.glb/.gltf) associado.' : '');

  renderPaintSwatches(car);

  // Build 3D Mesh (procedural imediato + modelo glTF/GLB real assíncrono se existir)
  if (scene) {
    RealCarModels.token++;
    const meshObj = buildSafeCarMesh(car);
    if (meshObj) mountCarObject(meshObj);
    loadRealModelIfAvailable(car);
  }
  renderAutopsyPanel();
}

function renderPaintSwatches(car) {
  dom.paintSwatches.innerHTML = '';
  dom.customColorPicker.value = car.default_color;
  dom.finishSelect.value = car.paint_finish || 'metallic';

  const palette = car.palette?.length
    ? car.palette
    : [{ name: 'Original', hex: car.default_color, finish: car.paint_finish }];

  palette.forEach((swatch, idx) => {
    const btn = document.createElement('button');
    btn.className = 'swatch-btn' + (idx === 0 ? ' active' : '');
    btn.style.background = swatch.hex;
    btn.title = `${swatch.name} (${swatch.finish})`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      dom.customColorPicker.value = swatch.hex;
      dom.finishSelect.value = swatch.finish || 'metallic';
      updateLivePaint(swatch.hex, swatch.finish || 'metallic');
    });
    dom.paintSwatches.appendChild(btn);
  });
}

function updateLivePaint(hex, finish) {
  state.paintOverride = { color: hex, finish };
  if (state.activeCarObj) {
    for (const mat of state.activeCarObj.userData.bodyMaterials) {
      applyPaintFinish(mat, hex, finish);
    }
    applyAutopsy3D();
  }
  if (state.autopsy.active) {
    renderAutopsyPanel();
  }
}

function applyAutopsy3D() {
  const carObj = state.activeCarObj;
  if (!carObj) return;
  const ud = carObj.userData;
  const active = state.autopsy.active;

  // Keep exterior body panels 100% solid opaque; Exploded View separates panels cleanly
  if (ud.shellMaterials) {
    for (const mat of ud.shellMaterials) {
      mat.transparent = false;
      mat.opacity = 1.0;
      mat.depthWrite = true;
      mat.needsUpdate = true;
    }
  }
  if (ud.rightCutawayMeshes) {
    for (const m of ud.rightCutawayMeshes) {
      m.visible = true;
    }
  }

  // Subsystem isolation & highlight inside Autopsy mode
  const subsystems = ud.autopsy?.subsystems;
  if (subsystems) {
    const sel = state.autopsy.subsystem;
    Object.entries(subsystems).forEach(([key, grp]) => {
      const focused = !active || sel === 'all' || sel === key;
      grp.traverse((obj) => {
        if (!obj.isMesh || !obj.material) return;
        const baseOp = obj.userData.baseOpacity ?? 1;
        const baseTrans = Boolean(obj.userData.baseTransparent);
        if (focused) {
          obj.material.transparent = baseTrans;
          obj.material.opacity = baseOp;
          obj.material.depthWrite = !baseTrans || baseOp > 0.85;
        } else {
          obj.material.transparent = true;
          obj.material.opacity = 0.14;
          obj.material.depthWrite = false;
        }
        obj.material.needsUpdate = true;
      });
    });
  }
}

function renderAutopsyDetails(hostEl, car, subsysKey) {
  if (!hostEl || !car) return;
  const infoMap = state.activeCarObj?.userData?.autopsy?.info?.subsystems;
  const block = infoMap?.[subsysKey] || infoMap?.all;
  if (!block) return;
  hostEl.innerHTML = `
    <div class="autopsy-details-head">
      <strong>${block.title}</strong>
      <span>${block.subtitle}</span>
    </div>
    ${block.details
      .map(
        ([k, v]) => `
      <div class="autopsy-detail-row">
        <span>${k}</span>
        <strong>${v}</strong>
      </div>
    `
      )
      .join('')}
  `;
}

function bindSvgInteractivity(container) {
  if (!container) return;
  container.querySelectorAll('[data-subsystem]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = el.dataset.subsystem;
      if (key) {
        setAutopsySubsystem(key, true);
      }
    });
  });
}

function renderAutopsyPanel() {
  const car = state.activeCar || (state.activeCarObj ? getStarterPrototypeCar() : null);
  if (!car) return;
  const active = state.autopsy.active;
  dom.autopsyPanel.hidden = !active;
  dom.toggleAutopsyBtn.classList.toggle('active', active);
  if (!active) return;

  dom.autopsySubtitle.textContent = `${car.brand} ${car.model}`;
  const paintHex = state.paintOverride?.color || car.default_color;
  const svgMarkup = renderAutopsySvg(car, paintHex, state.autopsy.subsystem);
  dom.autopsySvgHost.innerHTML = svgMarkup;
  bindSvgInteractivity(dom.autopsySvgHost);
  renderAutopsyDetails(dom.autopsyDetailsHost, car, state.autopsy.subsystem);

  if (!dom.autopsySvgModal.hidden) {
    dom.autopsyModalTitle.textContent = `Autópsia Técnica SVG — ${car.brand} ${car.model} (${car.year})`;
    dom.autopsyModalSub.textContent = `${car.engine} • ${car.horsepower} cv • ${car.drivetrain} • Clique em qualquer componente para focar em 3D`;
    dom.autopsySvgModalHost.innerHTML = svgMarkup;
    bindSvgInteractivity(dom.autopsySvgModalHost);
    renderAutopsyDetails(dom.autopsyModalDetailsHost, car, state.autopsy.subsystem);
  }
}

function setAutopsyActive(enabled) {
  state.autopsy.active = enabled;
  if (enabled) {
    RealCarModels.token++;
    state.toggles.hoodOpen = false;
    dom.toggleHoodBtn.classList.remove('active');
    if (state.autopsy.explode < 0.15) {
      state.autopsy.explode = 0.75;
    }
    const pct = Math.round(state.autopsy.explode * 100);
    dom.autopsyExplodeSlider.value = String(pct);
    dom.autopsyExplodeVal.textContent = `${pct}%`;
    if (state.activeCarObj?.userData?.isRealModel && state.activeCar) {
      mountCarObject(buildCarModel(state.activeCar));
    }
  } else if (state.activeCar) {
    loadRealModelIfAvailable(state.activeCar);
  }
  applyAutopsy3D();
  renderAutopsyPanel();
}

function setAutopsySubsystem(subsys, shouldFocusCamera = false) {
  state.autopsy.subsystem = subsys;
  dom.autopsySubsystemChips.querySelectorAll('.autopsy-chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.subsys === subsys);
  });
  applyAutopsy3D();
  renderAutopsyPanel();
  if (shouldFocusCamera) {
    focusCameraOnSubsystem(subsys);
  }
}

function applyWireframeMode(enabled) {
  if (!state.activeCarObj) return;
  for (const mesh of state.activeCarObj.userData.wireframeTargets) {
    if (Array.isArray(mesh.material)) {
      mesh.material.forEach((m) => (m.wireframe = enabled));
    } else if (mesh.material) {
      mesh.material.wireframe = enabled;
    }
  }
}

function cycleCar(delta) {
  if (state.filteredCars.length === 0) return;
  const idx = state.filteredCars.findIndex((c) => c.id === state.activeCar?.id);
  const nextIdx = (idx + delta + state.filteredCars.length) % state.filteredCars.length;
  selectCar(state.filteredCars[nextIdx]);
}

// =========================================================================
// EVENT LISTENERS
// =========================================================================
function bindEvents() {
  document.getElementById('toggleCatalogBtn').addEventListener('click', () => {
    dom.workspace.classList.toggle('hide-left');
  });
  document.getElementById('toggleSpecsBtn').addEventListener('click', () => {
    dom.workspace.classList.toggle('hide-right');
  });

  document.getElementById('prevCarBtn').addEventListener('click', () => cycleCar(-1));
  document.getElementById('nextCarBtn').addEventListener('click', () => cycleCar(1));

  dom.searchInput.addEventListener('input', (e) => {
    state.filters.q = e.target.value;
    applyFilters();
  });
  dom.brandFilter.addEventListener('change', (e) => {
    state.filters.brand = e.target.value;
    applyFilters();
  });
  dom.drivetrainFilter.addEventListener('change', (e) => {
    state.filters.drivetrain = e.target.value;
    applyFilters();
  });
  dom.sortSelect.addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    applyFilters();
  });
  dom.resetFiltersBtn.addEventListener('click', () => {
    state.filters = { q: '', category: 'Todos', brand: 'Todas', drivetrain: 'Todas', sort: 'hp_desc' };
    dom.searchInput.value = '';
    dom.brandFilter.value = 'Todas';
    dom.drivetrainFilter.value = 'Todas';
    dom.sortSelect.value = 'hp_desc';
    document.querySelectorAll('.chip').forEach((c, i) => c.classList.toggle('active', i === 0));
    applyFilters();
  });

  // Camera buttons
  document.querySelectorAll('.cam-btn[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => setCameraPreset(btn.dataset.cam));
  });
  document.getElementById('resetCamBtn').addEventListener('click', () => setCameraPreset('threeQuarter'));

  // Paint controls
  dom.customColorPicker.addEventListener('input', (e) => {
    document.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('active'));
    updateLivePaint(e.target.value, dom.finishSelect.value);
  });
  dom.finishSelect.addEventListener('change', (e) => {
    updateLivePaint(dom.customColorPicker.value, e.target.value);
  });

  // Interactive toggles
  dom.toggleAutopsyBtn.addEventListener('click', () => {
    setAutopsyActive(!state.autopsy.active);
  });

  dom.closeAutopsyBtn.addEventListener('click', () => {
    setAutopsyActive(false);
  });

  dom.autopsyExplodeSlider.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    state.autopsy.explode = val / 100;
    dom.autopsyExplodeVal.textContent = `${val}%`;
  });

  dom.autopsySubsystemChips.querySelectorAll('.autopsy-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      setAutopsySubsystem(chip.dataset.subsys, true);
    });
  });

  dom.expandAutopsySvgBtn.addEventListener('click', () => {
    dom.autopsySvgModal.hidden = false;
    renderAutopsyPanel();
  });

  dom.toggleTurntableBtn.addEventListener('click', () => {
    state.toggles.turntable = !state.toggles.turntable;
    if (controls) controls.autoRotate = state.toggles.turntable;
    dom.toggleTurntableBtn.classList.toggle('active', state.toggles.turntable);
  });

  dom.toggleDoorsBtn.addEventListener('click', () => {
    state.toggles.doorsOpen = !state.toggles.doorsOpen;
    dom.toggleDoorsBtn.classList.toggle('active', state.toggles.doorsOpen);
  });

  dom.toggleHoodBtn.addEventListener('click', () => {
    state.toggles.hoodOpen = !state.toggles.hoodOpen;
    dom.toggleHoodBtn.classList.toggle('active', state.toggles.hoodOpen);
  });

  dom.toggleLightsBtn.addEventListener('click', () => {
    state.toggles.lightsOn = !state.toggles.lightsOn;
    dom.toggleLightsBtn.classList.toggle('active', state.toggles.lightsOn);
    if (state.activeCar?.geometry?.has_popups) {
      state.toggles.popupsUp = state.toggles.lightsOn;
      dom.togglePopupsBtn.classList.toggle('active', state.toggles.popupsUp);
    }
  });

  dom.togglePopupsBtn.addEventListener('click', () => {
    state.toggles.popupsUp = !state.toggles.popupsUp;
    dom.togglePopupsBtn.classList.toggle('active', state.toggles.popupsUp);
  });

  dom.toggleDriveBtn.addEventListener('click', () => {
    state.toggles.wheelsSpin = !state.toggles.wheelsSpin;
    dom.toggleDriveBtn.classList.toggle('active', state.toggles.wheelsSpin);
  });

  dom.toggleWireframeBtn.addEventListener('click', () => {
    state.toggles.wireframe = !state.toggles.wireframe;
    dom.toggleWireframeBtn.classList.toggle('active', state.toggles.wireframe);
    applyWireframeMode(state.toggles.wireframe);
  });

  if (dom.toggleGarageBtn && window.__studioBg) {
    window.__studioBg.syncUI();
    dom.toggleGarageBtn.addEventListener('click', () => {
      window.__studioBg.toggle();
    });
  }

  if (dom.togglePerfModeBtn && window.__perfMode) {
    window.__perfMode.syncUI();
    dom.togglePerfModeBtn.addEventListener('click', () => {
      window.__perfMode.toggle();
    });
  }

  dom.studioThemeSelect.addEventListener('change', (e) => {
    const theme = e.target.value;
    if (studio) studio.setTheme(theme);
    document.body.classList.toggle('light-studio', theme === 'white_cyclo');
  });

  // Modals
  let previewGlbUrl = null;
  function revokeDesignerPreviewGlb() {
    if (previewGlbUrl) {
      URL.revokeObjectURL(previewGlbUrl);
      previewGlbUrl = null;
    }
  }

  function closeDesignerModal(restoreActive = true) {
    if (dom.createCarModal) dom.createCarModal.hidden = true;
    designerState.editingId = null;
    revokeDesignerPreviewGlb();
    if (restoreActive) {
      if (state.activeCar) selectCar(state.activeCar);
      else clearActiveCarView();
    }
  }

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.close === 'createCarModal') {
        closeDesignerModal(true);
      } else {
        document.getElementById(btn.dataset.close).hidden = true;
      }
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd && !bd.classList.contains('designer-backdrop')) {
        bd.hidden = true;
      }
    });
  });

  // Live 3D Vehicle Designer Studio & DB Persistence
  const STYLE_TEMPLATES_MAP = window.__STYLE_TEMPLATES__ || {};
  const CATEGORY_BY_STYLE = {
    van_cargo: 'Carrinha / Van',
    van_passenger: 'Carrinha / Van',
    wagon_estate: 'Carrinha Familiar',
    pickup: 'Pick-up',
    suv_boxy: 'SUV & 4x4',
    suv_sport: 'SUV & 4x4',
    hot_hatch: 'Citadino',
    sedan_sport: 'Sedan & Rally',
    classic_gt: 'Clássico',
    classic_roadster: 'Clássico',
    hypercar_aero: 'Hipercarro',
    wedge_supercar: 'Superdesportivo',
    cyber_wedge: 'Elétrico',
  };
  const designerState = { editingId: null };

  function syncDesignerLabels() {
    if (dom.valLength && dom.designLength) dom.valLength.textContent = `${Number(dom.designLength.value).toFixed(2)} m`;
    if (dom.valWidth && dom.designWidth) dom.valWidth.textContent = `${Number(dom.designWidth.value).toFixed(2)} m`;
    if (dom.valHeight && dom.designHeight) dom.valHeight.textContent = `${Number(dom.designHeight.value).toFixed(2)} m`;
    if (dom.valClearance && dom.designClearance) dom.valClearance.textContent = `${Number(dom.designClearance.value).toFixed(2)} m`;
    if (dom.valNoseHeight && dom.designNoseHeight) dom.valNoseHeight.textContent = `${Number(dom.designNoseHeight.value).toFixed(2)} m`;
    if (dom.valHoodHeight && dom.designHoodHeight) dom.valHoodHeight.textContent = `${Number(dom.designHoodHeight.value).toFixed(2)} m`;
    if (dom.valCabStart && dom.designCabStart) dom.valCabStart.textContent = `${Math.round(Number(dom.designCabStart.value) * 100)}%`;
    if (dom.valCabEnd && dom.designCabEnd) dom.valCabEnd.textContent = `${Math.round(Number(dom.designCabEnd.value) * 100)}%`;
    if (dom.valWheelR && dom.designWheelR) dom.valWheelR.textContent = `${Number(dom.designWheelR.value).toFixed(2)} m`;
  }

  function applyDesignTemplateToForm(bodyStyle, existingGeo = null) {
    const base = existingGeo || STYLE_TEMPLATES_MAP[bodyStyle] || STYLE_TEMPLATES_MAP.wedge_supercar || {};
    const g = { ...base, body_style: bodyStyle };
    const setVal = (el, v) => { if (el && v !== undefined && v !== null) el.value = String(v); };
    setVal(dom.designLength, g.length ?? 4.5);
    setVal(dom.designWidth, g.width ?? 1.94);
    setVal(dom.designHeight, g.height ?? 1.24);
    setVal(dom.designClearance, g.ground_clearance ?? 0.12);
    setVal(dom.designNoseHeight, g.nose_height ?? 0.48);
    setVal(dom.designHoodHeight, g.hood_height ?? 0.72);
    setVal(dom.designCabStart, g.cabin_start ?? 0.56);
    setVal(dom.designCabEnd, g.cabin_end ?? 0.22);
    setVal(dom.designWheelR, g.wheel_radius ?? 0.34);
    setVal(dom.designHeadlights, g.headlight_style || 'sleek_led');
    setVal(dom.designTaillights, g.taillight_style || 'bar_futuristic');
    setVal(dom.designGrille, g.grille_style || 'splitter_wide');
    setVal(dom.designSpokeStyle, g.spoke_style || 'twin_5');
    setVal(dom.designSpoiler, g.spoiler_type || 'none');
    setVal(dom.designIntake, g.intake_style || 'none');
    setVal(dom.designExhaust, g.exhaust_style || 'quad_round');
    setVal(dom.newCarDoorType, g.door_type || 'standard');
    setVal(dom.designStripeColor, g.stripe_color || '#ffffff');
    if (dom.designHasStripes) dom.designHasStripes.checked = Boolean(g.has_stripes);
    if (dom.designHasSpareTire) dom.designHasSpareTire.checked = Boolean(g.has_spare_tire);
    if (dom.designHasPopups) dom.designHasPopups.checked = Boolean(g.has_popups);
    if (dom.designHasRollcage) dom.designHasRollcage.checked = Boolean(g.has_rollcage);
    if (!existingGeo && dom.newCarCategory && CATEGORY_BY_STYLE[bodyStyle]) {
      dom.newCarCategory.value = CATEGORY_BY_STYLE[bodyStyle];
    }
    syncDesignerLabels();
  }

  function buildDesignerPayload() {
    const bodyStyle = dom.newCarBodyStyle?.value || 'wedge_supercar';
    const base = STYLE_TEMPLATES_MAP[bodyStyle] || STYLE_TEMPLATES_MAP.wedge_supercar || {};
    const length = Number(dom.designLength?.value || base.length || 4.5);
    const width = Number(dom.designWidth?.value || base.width || 1.94);
    const height = Number(dom.designHeight?.value || base.height || 1.24);
    const clearance = Number(dom.designClearance?.value || base.ground_clearance || 0.12);
    const noseH = Math.min(height - 0.18, Number(dom.designNoseHeight?.value || base.nose_height || 0.46));
    const hoodH = Math.max(noseH, Math.min(height - 0.12, Number(dom.designHoodHeight?.value || base.hood_height || 0.72)));
    const cabEnd = Number(dom.designCabEnd?.value ?? base.cabin_end ?? 0.22);
    const cabStart = Math.max(cabEnd + 0.12, Number(dom.designCabStart?.value ?? base.cabin_start ?? 0.56));
    const beltH = Math.max(hoodH, Math.min(height - 0.08, Math.max(Number(base.beltline_height || hoodH + 0.10), hoodH + 0.06)));
    const deckH = Math.max(hoodH, Math.min(height - 0.06, Math.max(Number(base.rear_deck_height || beltH + 0.02), beltH)));
    const wheelR = Math.min(height * 0.38, Number(dom.designWheelR?.value || base.wheel_radius || 0.34));
    const rawFrontOh = Number(base.front_overhang || 0.94);
    const rawRearOh = Number(base.rear_overhang || 0.98);
    let frontOh = Math.min(rawFrontOh, length * 0.24);
    let rearOh = Math.min(rawRearOh, length * 0.26);
    if (length - frontOh - rearOh < 1.9) {
      const s = (length - 1.95) / Math.max(0.01, frontOh + rearOh);
      frontOh *= s;
      rearOh *= s;
    }

    const rawBrand = dom.newCarBrand?.value.trim() || '';
    const rawModel = dom.newCarModel?.value.trim() || '';
    const hpVal = Number(dom.newCarHp?.value || 420);
    const speedVal = Number(dom.newCarSpeed?.value || 260);
    const accelVal = Number(dom.newCarAccel?.value || 4.8);
    const weightVal = Number(dom.newCarWeight?.value || 1650);
    const yearVal = Number(dom.newCarYear?.value || 2025);
    const defaultColor = dom.newCarColor?.value || '#0e579b';
    const paintFinish = dom.newCarFinish?.value || 'metallic';
    const caliperColor = dom.designCaliperColor?.value || '#ef4444';

    const geometry = {
      ...base,
      body_style: bodyStyle,
      length: Number(length.toFixed(2)),
      width: Number(width.toFixed(2)),
      height: Number(height.toFixed(2)),
      front_overhang: Number(frontOh.toFixed(2)),
      rear_overhang: Number(rearOh.toFixed(2)),
      ground_clearance: Number(clearance.toFixed(2)),
      nose_height: Number(noseH.toFixed(2)),
      hood_height: Number(hoodH.toFixed(2)),
      beltline_height: Number(beltH.toFixed(2)),
      rear_deck_height: Number(deckH.toFixed(2)),
      cabin_start: Number(cabStart.toFixed(2)),
      cabin_end: Number(cabEnd.toFixed(2)),
      cabin_width_ratio: Number(base.cabin_width_ratio || 0.78),
      wheel_radius: Number(wheelR.toFixed(2)),
      wheel_width: Number(base.wheel_width || 0.27),
      headlight_style: dom.designHeadlights?.value || base.headlight_style || 'sleek_led',
      taillight_style: dom.designTaillights?.value || base.taillight_style || 'bar_futuristic',
      grille_style: dom.designGrille?.value || base.grille_style || 'splitter_wide',
      spoke_style: dom.designSpokeStyle?.value || base.spoke_style || 'twin_5',
      spoiler_type: dom.designSpoiler?.value || 'none',
      intake_style: dom.designIntake?.value || 'none',
      exhaust_style: dom.designExhaust?.value || 'quad_round',
      roof_type: base.roof_type || 'coupe',
      door_type: dom.newCarDoorType?.value || 'standard',
      has_stripes: Boolean(dom.designHasStripes?.checked),
      stripe_color: dom.designStripeColor?.value || '#ffffff',
      has_spare_tire: Boolean(dom.designHasSpareTire?.checked),
      has_popups: Boolean(dom.designHasPopups?.checked),
      has_rollcage: Boolean(dom.designHasRollcage?.checked),
    };

    return {
      brand: rawBrand,
      model: rawModel,
      year: yearVal,
      category: dom.newCarCategory?.value || 'Superdesportivo',
      engine: dom.newCarEngine?.value.trim() || 'Motor Personalizado',
      horsepower: hpVal,
      torque_nm: Math.round(hpVal * 1.1),
      top_speed_kmh: speedVal,
      zero_to_100: accelVal,
      weight_kg: weightVal,
      price_eur: 85000,
      drivetrain: dom.newCarDrivetrain?.value || 'AWD',
      transmission: '7-vel. Dupla Embraiagem',
      country: 'Personalizado',
      default_color: defaultColor,
      paint_finish: paintFinish,
      caliper_color: caliperColor,
      interior_color: '#1e2026',
      description: dom.newCarDesc?.value.trim() || '',
      body_style: bodyStyle,
      geometry,
    };
  }

  function previewDesignerLive() {
    syncDesignerLabels();
    if (!scene || dom.createCarModal?.hidden) return;
    const payload = buildDesignerPayload();
    const previewCar = {
      ...payload,
      id: designerState.editingId || '__preview__',
      brand: payload.brand || 'Protótipo',
      model: payload.model || 'Em Criação',
      description: payload.description || 'Pré-visualização 3D em tempo real no Estúdio Auto3D.',
      palette: [{ name: 'Cor Ativa', hex: payload.default_color, finish: payload.paint_finish }],
    };
    state.paintOverride = { color: previewCar.default_color, finish: previewCar.paint_finish };
    renderHeroAndSpecs(previewCar);

    if (dom.newCarGlbInput?.files?.length) {
      if (state.activeCarObj?.userData?.isRealModel) {
        for (const mat of state.activeCarObj.userData.bodyMaterials || []) {
          applyPaintFinish(mat, previewCar.default_color, previewCar.paint_finish);
        }
      }
      return;
    }

    RealCarModels.token++;
    const obj = buildSafeCarMesh(previewCar);
    if (obj) mountCarObject(obj);
  }

  async function previewDesignerGlbFile(file) {
    if (!file || !scene) return;
    setActionStatus(dom.createCarStatus, 'A carregar pré-visualização 3D do ficheiro .glb...');
    revokeDesignerPreviewGlb();
    previewGlbUrl = URL.createObjectURL(file);
    const payload = buildDesignerPayload();
    const previewCar = {
      ...payload,
      id: designerState.editingId || '__preview_glb__',
      brand: payload.brand || 'Protótipo',
      model: payload.model || file.name.replace(/\.glb$/i, ''),
    };
    state.paintOverride = { color: previewCar.default_color, finish: previewCar.paint_finish };
    const token = ++RealCarModels.token;
    try {
      const root = await buildRealCarModel(previewCar, { url: previewGlbUrl });
      if (token !== RealCarModels.token || dom.createCarModal?.hidden) {
        disposeObject3D(root);
        return;
      }
      mountCarObject(root);
      renderHeroAndSpecs(previewCar);
      setActionStatus(dom.createCarStatus, `Modelo .glb carregado: ${file.name}`);
    } catch (err) {
      setActionStatus(
        dom.createCarStatus,
        `Não foi possível ler este .glb (${err?.message || 'verifica se usa compressão Draco'}). A manter modelo procedural.`,
        true
      );
      if (dom.newCarGlbInput) dom.newCarGlbInput.value = '';
      revokeDesignerPreviewGlb();
      previewDesignerLive();
    }
  }

  function openDesignerStudio(editCar = null) {
    if (!dom.createCarModal || !dom.createCarForm) return;
    setActionStatus(dom.createCarStatus, '');
    if (dom.newCarGlbInput) dom.newCarGlbInput.value = '';
    if (editCar) {
      designerState.editingId = editCar.id;
      if (dom.designerModalTitle) dom.designerModalTitle.textContent = `Editar Design — ${editCar.brand} ${editCar.model}`;
      if (dom.submitCreateCarBtn) dom.submitCreateCarBtn.textContent = 'Guardar Alterações';
      if (dom.newCarBrand) dom.newCarBrand.value = editCar.brand || '';
      if (dom.newCarModel) dom.newCarModel.value = editCar.model || '';
      if (dom.newCarYear) dom.newCarYear.value = String(editCar.year || 2025);
      if (dom.newCarCategory) dom.newCarCategory.value = editCar.category || 'Superdesportivo';
      if (dom.newCarEngine) dom.newCarEngine.value = editCar.engine || 'Motor Personalizado';
      if (dom.newCarHp) dom.newCarHp.value = String(editCar.horsepower || 420);
      if (dom.newCarSpeed) dom.newCarSpeed.value = String(editCar.top_speed_kmh || 260);
      if (dom.newCarAccel) dom.newCarAccel.value = String(editCar.zero_to_100 || 4.8);
      if (dom.newCarWeight) dom.newCarWeight.value = String(editCar.weight_kg || 1650);
      if (dom.newCarDrivetrain) dom.newCarDrivetrain.value = editCar.drivetrain || 'AWD';
      if (dom.newCarColor) dom.newCarColor.value = editCar.default_color || '#0e579b';
      if (dom.newCarFinish) dom.newCarFinish.value = editCar.paint_finish || 'metallic';
      if (dom.designCaliperColor) dom.designCaliperColor.value = editCar.caliper_color || '#ef4444';
      if (dom.newCarDesc) dom.newCarDesc.value = editCar.description || '';
      const bStyle = editCar.geometry?.body_style || 'wedge_supercar';
      if (dom.newCarBodyStyle) dom.newCarBodyStyle.value = bStyle;
      applyDesignTemplateToForm(bStyle, editCar.geometry);
    } else {
      designerState.editingId = null;
      if (dom.designerModalTitle) dom.designerModalTitle.textContent = 'Estúdio de Criação 3D';
      if (dom.submitCreateCarBtn) dom.submitCreateCarBtn.textContent = 'Guardar na Base de Dados';
      dom.createCarForm.reset();
      const defaultStyle = dom.newCarBodyStyle?.value || 'wedge_supercar';
      applyDesignTemplateToForm(defaultStyle);
    }
    dom.createCarModal.hidden = false;
    previewDesignerLive();
  }

  if (dom.openCreateCarBtn && dom.createCarModal) {
    dom.openCreateCarBtn.addEventListener('click', () => openDesignerStudio(null));
  }

  if (dom.editDesignBtn) {
    dom.editDesignBtn.addEventListener('click', () => {
      if (state.activeCar) openDesignerStudio(state.activeCar);
    });
  }

  if (dom.newCarBodyStyle) {
    dom.newCarBodyStyle.addEventListener('change', (e) => {
      applyDesignTemplateToForm(e.target.value);
      previewDesignerLive();
    });
  }

  if (dom.newCarGlbInput) {
    dom.newCarGlbInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) {
        previewDesignerGlbFile(file);
      } else {
        revokeDesignerPreviewGlb();
        previewDesignerLive();
      }
    });
  }

  if (dom.createCarForm) {
    dom.createCarForm.addEventListener('input', (e) => {
      if (e.target === dom.newCarBodyStyle || e.target === dom.newCarGlbInput) return;
      previewDesignerLive();
    });
    dom.createCarForm.addEventListener('change', (e) => {
      if (e.target === dom.newCarBodyStyle || e.target === dom.newCarGlbInput) return;
      previewDesignerLive();
    });
  }

  async function attachGlbToCar(carId, file) {
    if (!file) return null;
    if (!file.name.toLowerCase().endsWith('.glb')) {
      throw new Error('Seleciona um ficheiro .glb válido.');
    }
    window.__CAR_MODELS__ = window.__CAR_MODELS__ || {};
    if (state.apiConnected) {
      const res = await fetch(`/api/models/${encodeURIComponent(carId)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'model/gltf-binary' },
        body: file,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Erro ao guardar ficheiro .glb no servidor.');
      }
      window.__CAR_MODELS__[carId] = { ...(data.model || { url: `models/${carId}.glb` }), _v: Date.now() };
      return window.__CAR_MODELS__[carId];
    }
    const blobUrl = URL.createObjectURL(file);
    window.__CAR_MODELS__[carId] = { url: blobUrl, _v: Date.now() };
    return window.__CAR_MODELS__[carId];
  }

  if (dom.createCarForm) {
    dom.createCarForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      setActionStatus(dom.createCarStatus, '');
      const glbFile = dom.newCarGlbInput?.files?.[0] || null;
      const payload = buildDesignerPayload();
      const isEdit = Boolean(designerState.editingId);

      if (dom.submitCreateCarBtn) dom.submitCreateCarBtn.disabled = true;
      try {
        let savedCar;
        if (state.apiConnected) {
          const url = isEdit ? `/api/cars/${encodeURIComponent(designerState.editingId)}` : '/api/cars';
          const res = await fetch(url, {
            method: isEdit ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            throw new Error(data.error || 'Erro ao guardar veículo na base de dados.');
          }
          savedCar = data;
          if (glbFile) {
            await attachGlbToCar(savedCar.id, glbFile);
          }
          state.filters = { q: '', category: 'Todos', brand: 'Todas', drivetrain: 'Todas', sort: state.filters.sort };
          if (dom.searchInput) dom.searchInput.value = '';
          if (dom.brandFilter) dom.brandFilter.value = 'Todas';
          if (dom.drivetrainFilter) dom.drivetrainFilter.value = 'Todas';
          closeDesignerModal(false);
          await loadDatabase(savedCar.id);
        } else {
          const localCustom = readLocalCustomCars();
          const brandName = payload.brand || 'Protótipo';
          const baseModelName = payload.model || 'Veículo Sem Nome';
          let uniqueId = designerState.editingId;
          let seq = 2;
          if (!uniqueId) {
            const slugBase = `${brandName}-${baseModelName}-${payload.year}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'custom-car';
            uniqueId = slugBase;
            const usedIds = new Set([...state.allCars, ...localCustom].map((c) => c.id));
            while (usedIds.has(uniqueId)) {
              uniqueId = `${slugBase}-${seq++}`;
            }
          }
          savedCar = {
            ...payload,
            id: uniqueId,
            brand: brandName,
            model: !payload.model && seq > 2 ? `${baseModelName} #${seq - 1}` : baseModelName,
            description: payload.description || `Projeto personalizado ${brandName} ${baseModelName} (${payload.year}).`,
            palette: [
              { name: 'Cor Principal', hex: payload.default_color, finish: payload.paint_finish },
              { name: 'Preto Carbono', hex: '#181a20', finish: 'metallic' },
              { name: 'Branco Pérola', hex: '#f1f4f8', finish: 'pearl' },
            ],
            is_custom: 1,
          };
          const filteredLocal = localCustom.filter((c) => c.id !== uniqueId);
          filteredLocal.push(savedCar);
          writeLocalCustomCars(filteredLocal);
          if (glbFile) {
            await attachGlbToCar(savedCar.id, glbFile);
          }
          state.filters = { q: '', category: 'Todos', brand: 'Todas', drivetrain: 'Todas', sort: state.filters.sort };
          closeDesignerModal(false);
          await loadDatabase(savedCar.id);
        }

        if (!state.apiConnected) {
          setActionStatus(dom.carActionStatus, 'Guardado localmente (executa python3.14 app.py para gravar na BD SQLite).');
        } else {
          setActionStatus(dom.carActionStatus, isEdit ? 'Alterações guardadas na base de dados!' : 'Veículo guardado na base de dados SQLite!');
        }
      } catch (err) {
        setActionStatus(dom.createCarStatus, err?.message || 'Erro ao guardar veículo.', true);
      } finally {
        if (dom.submitCreateCarBtn) dom.submitCreateCarBtn.disabled = false;
      }
    });
  }

  if (dom.attachGlbInput) {
    dom.attachGlbInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      const car = state.activeCar;
      if (!file || !car) return;
      setActionStatus(dom.carActionStatus, 'A carregar modelo .glb...');
      try {
        await attachGlbToCar(car.id, file);
        loadRealModelIfAvailable(car);
        setActionStatus(
          dom.carActionStatus,
          state.apiConnected
            ? `Modelo guardado em models/${car.id}.glb!`
            : 'Pré-visualização .glb ativa (inicia python3.14 app.py para guardar em disco).'
        );
      } catch (err) {
        setActionStatus(dom.carActionStatus, err?.message || 'Falha ao anexar ficheiro .glb.', true);
      } finally {
        e.target.value = '';
      }
    });
  }

  if (dom.rotateRealModelBtn) {
    dom.rotateRealModelBtn.addEventListener('click', async () => {
      const car = state.activeCar;
      if (!car) return;
      window.__CAR_MODELS__ = window.__CAR_MODELS__ || {};
      const cfg = window.__CAR_MODELS__[car.id];
      if (!cfg) return;
      const nextRot = ((Number(cfg.rotationY) || 0) + 90) % 360;
      cfg.rotationY = nextRot;
      cfg._v = Date.now();
      if (state.apiConnected) {
        try {
          await fetch(`/api/models/${encodeURIComponent(car.id)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rotationY: nextRot }),
          });
        } catch (_) {}
      }
      loadRealModelIfAvailable(car);
      setActionStatus(dom.carActionStatus, `Orientação .GLB atualizada: ${nextRot}°`);
    });
  }

  if (dom.deleteCustomCarBtn) {
    dom.deleteCustomCarBtn.addEventListener('click', async () => {
      const car = state.activeCar;
      if (!car || !car.is_custom) return;
      try {
        if (state.apiConnected) {
          const res = await fetch(`/api/cars/${encodeURIComponent(car.id)}`, { method: 'DELETE' });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            throw new Error(data.error || 'Não foi possível eliminar o veículo.');
          }
        } else {
          const next = readLocalCustomCars().filter((c) => c.id !== car.id);
          writeLocalCustomCars(next);
        }
        if (window.__CAR_MODELS__?.[car.id]) {
          delete window.__CAR_MODELS__[car.id];
        }
        await loadDatabase();
      } catch (err) {
        setActionStatus(dom.carActionStatus, err?.message || 'Erro ao eliminar veículo.', true);
      }
    });
  }

  // 3D Raycast clicking on internal components in Autopsy mode
  const raycaster = new THREE.Raycaster();
  const pointerDownPos = { x: 0, y: 0 };
  dom.canvasHost.addEventListener('pointerdown', (e) => {
    pointerDownPos.x = e.clientX;
    pointerDownPos.y = e.clientY;
  });
  dom.canvasHost.addEventListener('pointerup', (e) => {
    if (!state.autopsy.active || !camera || !state.activeCarObj) return;
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (dist > 6) return;
    const rect = dom.canvasHost.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(ndc, camera);
    const autopsyGrp = state.activeCarObj.userData?.autopsy?.group;
    if (!autopsyGrp) return;
    const hits = raycaster.intersectObjects(autopsyGrp.children, true);
    const hitSubsys = hits.find((h) => h.object?.userData?.autopsySubsystem)?.object?.userData?.autopsySubsystem;
    if (hitSubsys) {
      setAutopsySubsystem(hitSubsys, false);
    }
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowRight') cycleCar(1);
    else if (e.key === 'ArrowLeft') cycleCar(-1);
    else if (e.key.toLowerCase() === 'r') setCameraPreset('threeQuarter');
    else if (e.key.toLowerCase() === 'l') dom.toggleLightsBtn.click();
    else if (e.key.toLowerCase() === 'p') dom.toggleDoorsBtn.click();
    else if (e.key.toLowerCase() === 'h') dom.toggleHoodBtn.click();
    else if (e.key.toLowerCase() === 'x') dom.toggleAutopsyBtn.click();
    else if (e.key.toLowerCase() === 'g' && dom.toggleGarageBtn) dom.toggleGarageBtn.click();
    else if (e.key.toLowerCase() === 'm' && dom.togglePerfModeBtn) dom.togglePerfModeBtn.click();
  });
}

// Boot
initThree();
bindEvents();
loadDatabase();
})();
"""
