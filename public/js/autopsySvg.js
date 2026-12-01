import { analyzeCarPowertrain } from './autopsy3d.js';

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
export function renderAutopsySvg(car, paintHex = null, activeSubsystem = 'all') {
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
    : g.roof_type === 'hatch' || g.roof_type === 'suv_box' || g.roof_type === 'wagon'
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
