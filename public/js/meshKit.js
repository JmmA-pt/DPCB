import * as THREE from 'three';

/**
 * Creates a chamfered/beveled box BufferGeometry (no razor-sharp edges).
 * Uses ExtrudeGeometry with rounded bevels centered on origin.
 */
export function createBevelBoxGeo(w, h, d, bevel = null) {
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
export function createGearGeo(teeth = 18, rRoot = 0.08, rTip = 0.10, thick = 0.04) {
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
export function createCamLobeGeo(width = 0.028, baseR = 0.022, lift = 0.016, segs = 24) {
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
export function createCrankWebGeo(crankR = 0.06, thick = 0.022, segs = 28) {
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
export function createImpellerGroup(radius = 0.045, blades = 7, hubMat, bladeMat) {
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
export function createWankelHousingGeo(rotorR = 0.12, width = 0.065, segs = 48) {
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
export function createWankelRotorGeo(rotorR = 0.095, width = 0.056) {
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
export function createHelixSpringGeo(turns = 5, coilR = 0.028, wireR = 0.005, length = 0.16) {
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
export function createAirfoilWingGeo(span = 1.6, chord = 0.24, thickness = 0.032) {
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
export function createCoupledPipeGroup(points, radius, pipeMat, couplerIndices = [], couplerMat = null, clampMat = null) {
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
