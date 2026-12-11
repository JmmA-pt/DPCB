function renderMfgBackdropSvg(suffix: string): string {
  return `
  <div class="mfg-backdrop" aria-hidden="true">
    <svg class="mfg-backdrop-svg" viewBox="0 0 1600 960" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="uvCollimatedBeam_${suffix}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#a855f7" stop-opacity="0.88" />
          <stop offset="35%" stop-color="#818cf8" stop-opacity="0.52" />
          <stop offset="72%" stop-color="#38bdf8" stop-opacity="0.34" />
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.04" />
        </linearGradient>
        <linearGradient id="uvSlitGlow_${suffix}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#818cf8" stop-opacity="0.0" />
          <stop offset="35%" stop-color="#a855f7" stop-opacity="0.48" />
          <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.92" />
          <stop offset="65%" stop-color="#a855f7" stop-opacity="0.48" />
          <stop offset="100%" stop-color="#818cf8" stop-opacity="0.0" />
        </linearGradient>
        <radialGradient id="uvSourceHalo_${suffix}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#c084fc" stop-opacity="0.72" />
          <stop offset="45%" stop-color="#6366f1" stop-opacity="0.28" />
          <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Lithography Scanner Header Callout -->
      <text x="52" y="64" fill="#c084fc" font-size="13" font-weight="800" letter-spacing="0.24em">UV PHOTOLITHOGRAPHY • MASK PROJECTION EXPOSURE</text>
      <text x="52" y="84" fill="#64748b" font-size="10.5" font-weight="700" letter-spacing="0.14em">λ 365nm i-LINE / 193nm DUV / 13.5nm EUV → CHROME PHOTOMASK → PROJECTION OPTICS → PHOTORESIST WAFER &amp; PCB</text>

      <!-- Upper Optical Bench & Condenser Mirror Mounts -->
      <rect x="260" y="96" width="1080" height="32" rx="6" fill="rgba(15,23,42,0.58)" stroke="#334155" stroke-width="1.4" />
      <line x1="80" y1="112" x2="1520" y2="112" stroke="#475569" stroke-width="1.2" stroke-dasharray="8 8" />

      <!-- Photomask / Chrome-on-Quartz Reticle Plate -->
      <g transform="translate(320, 238)">
        <rect x="0" y="0" width="960" height="122" rx="10" fill="rgba(15,23,42,0.45)" stroke="#818cf8" stroke-width="1.6" />
        <text x="16" y="22" fill="#a5b4fc" font-size="10" font-weight="800" letter-spacing="0.12em">QUARTZ PHOTOMASK RETICLE • 4× REDUCTION CHROME PATTERN</text>
        <!-- Reticle alignment crosshairs -->
        <g stroke="#c084fc" stroke-width="1.4">
          <line x1="22" y1="68" x2="46" y2="68" />
          <line x1="34" y1="56" x2="34" y2="80" />
          <circle cx="34" cy="68" r="8" fill="none" />
          <line x1="914" y1="68" x2="938" y2="68" />
          <line x1="926" y1="56" x2="926" y2="80" />
          <circle cx="926" cy="68" r="8" fill="none" />
        </g>
        <!-- Fine Chrome Mask Slit Geometry -->
        <path class="uv-trace-pulse" d="M 88,52 L 240,52 L 268,76 L 430,76 L 460,52 L 620,52 L 652,82 L 870,82" fill="none" stroke="#818cf8" stroke-width="2" />
        <path class="uv-trace-pulse" d="M 88,92 L 220,92 L 248,66 L 448,66 L 478,94 L 640,94 L 670,64 L 870,64" fill="none" stroke="#38bdf8" stroke-width="1.8" />
        <rect x="290" y="42" width="54" height="58" rx="4" fill="none" stroke="#a855f7" stroke-width="1.2" stroke-dasharray="4 3" />
        <rect x="520" y="42" width="54" height="58" rx="4" fill="none" stroke="#a855f7" stroke-width="1.2" stroke-dasharray="4 3" />
      </g>

      <!-- Projection Reduction Lens Assembly -->
      <g class="uv-lens-ring" transform="translate(800, 442)">
        <ellipse cx="0" cy="0" rx="280" ry="26" fill="rgba(99,102,241,0.14)" stroke="#818cf8" stroke-width="1.6" />
        <ellipse cx="0" cy="0" rx="190" ry="16" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.3" />
        <text x="300" y="5" fill="#94a3b8" font-size="9.5" font-weight="800" letter-spacing="0.12em">HIGH-NA PROJECTION OPTICS (NA 0.55)</text>
      </g>

      <!-- Animated Sweeping UV Exposure Carriage + Beam -->
      <g class="uv-scan-carriage">
        <circle cx="800" cy="112" r="95" fill="url(#uvSourceHalo_${suffix})" />
        <rect x="734" y="88" width="132" height="44" rx="8" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.8" />
        <text x="800" y="114" text-anchor="middle" fill="#e9d5ff" font-size="10.5" font-weight="800" letter-spacing="0.12em">UV LASER SLIT</text>

        <!-- Upper collimated beam onto photomask -->
        <polygon points="752,132 848,132 886,238 714,238" fill="url(#uvCollimatedBeam_${suffix})" />
        <!-- Lower focused projection cone onto photoresist stage -->
        <polygon points="714,360 886,360 950,780 650,780" fill="url(#uvCollimatedBeam_${suffix})" />
        <!-- Crisp vertical slit laser line -->
        <rect x="762" y="132" width="76" height="656" fill="url(#uvSlitGlow_${suffix})" />
        <line x1="800" y1="132" x2="800" y2="788" stroke="#e0f2fe" stroke-width="1.6" opacity="0.7" />
      </g>

      <!-- Photoresist Wafer / Copper-Clad PCB Exposure Chuck Stage (Bottom) -->
      <g transform="translate(180, 680)">
        <ellipse cx="620" cy="130" rx="560" ry="118" fill="rgba(15,23,42,0.52)" stroke="#334155" stroke-width="1.8" />
        <ellipse cx="620" cy="130" rx="510" ry="98" fill="rgba(12,74,110,0.16)" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="8 6" />
        <!-- Exposed die / PCB trace stepper matrix grid -->
        <g stroke="#38bdf8" stroke-width="1" opacity="0.55">
          <rect x="260" y="76" width="110" height="68" rx="4" fill="rgba(56,189,248,0.06)" />
          <rect x="386" y="76" width="110" height="68" rx="4" fill="rgba(168,85,247,0.08)" />
          <rect x="512" y="76" width="110" height="68" rx="4" fill="rgba(56,189,248,0.06)" />
          <rect x="638" y="76" width="110" height="68" rx="4" fill="rgba(168,85,247,0.08)" />
          <rect x="764" y="76" width="110" height="68" rx="4" fill="rgba(56,189,248,0.06)" />
          <rect x="890" y="76" width="110" height="68" rx="4" fill="rgba(56,189,248,0.06)" />
        </g>
        <text x="620" y="212" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="800" letter-spacing="0.16em">PHOTORESIST EXPOSURE CHUCK • SUB-MICRON &amp; PCB TRACE PATTERNING</text>
      </g>

      <!-- Left & Right Laser Interferometer Stage Alignment Sensors -->
      <g stroke="#818cf8" stroke-width="1.3" opacity="0.72">
        <rect x="46" y="420" width="116" height="90" rx="8" fill="rgba(15,23,42,0.55)" />
        <text x="104" y="450" text-anchor="middle" fill="#c084fc" font-size="9.5" font-weight="800">LASER ALIGN</text>
        <text x="104" y="468" text-anchor="middle" fill="#64748b" font-size="8.5" font-weight="700">±0.8 nm STAGE</text>
        <line x1="162" y1="465" x2="340" y2="465" stroke="#a855f7" stroke-dasharray="5 5" />

        <rect x="1438" y="420" width="116" height="90" rx="8" fill="rgba(15,23,42,0.55)" />
        <text x="1496" y="450" text-anchor="middle" fill="#c084fc" font-size="9.5" font-weight="800">DOSE SENSOR</text>
        <text x="1496" y="468" text-anchor="middle" fill="#64748b" font-size="8.5" font-weight="700">35 mJ/cm² UV</text>
        <line x1="1260" y1="465" x2="1438" y2="465" stroke="#38bdf8" stroke-dasharray="5 5" />
      </g>
    </svg>
  </div>
`;
}

export const BOARD_MAP_HTML_BODY = `
  <!-- Initial Platform Choice Menu -->
  <div id="startMenuOverlay" class="start-menu-backdrop" role="dialog" aria-modal="true" aria-labelledby="startMenuTitle">
    ${renderMfgBackdropSvg('menu')}
    <div class="start-menu-shell">
      <button id="secretLithoMenuBtn" class="secret-litho-btn secret-litho-menu" type="button" title="Secret Fab Lab: How Lithography, Wafers &amp; Components Work (Shortcut: L)">
        <span class="secret-pad-dot"></span>
        <span class="secret-pad-code">◈ λ</span>
        <span class="secret-pad-reveal">Lithography &amp; Wafers</span>
      </button>
      <div class="start-menu-header">
        <span class="badge accent cyber-hud-tag">SYS // 2D SILICON &amp; CIRCUIT ARCHITECTURE</span>
        <h1 id="startMenuTitle" class="cyber-title">Dynamic PCB</h1>
        <p class="cyber-subtitle">beauty of Hardware</p>
      </div>

      <div class="platform-grid">
        <button id="choosePcBtn" class="platform-card pc" data-choose-platform="pc">
          <div class="platform-card-top">
            <span class="platform-icon">🖥</span>
            <span id="pcBoardCount" class="platform-count">PC Hardware</span>
          </div>
          <h2>PC Components</h2>
          <p>Explore precision Desktop &amp; Workstation architectures, high-speed copper traces, and core silicon subsystems.</p>
          <div class="platform-tags">
            <span class="platform-tag">Motherboards</span>
            <span class="platform-tag">Graphics Cards</span>
            <span class="platform-tag">Processors</span>
            <span class="platform-tag">Memory &amp; Storage</span>
          </div>
        </button>

        <button id="chooseMobileBtn" class="platform-card mobile" data-choose-platform="mobile">
          <div class="platform-card-top">
            <span class="platform-icon">📱</span>
            <span id="mobileBoardCount" class="platform-count">Mobile Hardware</span>
          </div>
          <h2>Mobile Devices</h2>
          <p>Inspect ultra-compact Smartphones, Ultrabooks &amp; Handhelds engineered in high-density layouts.</p>
          <div class="platform-tags">
            <span class="platform-tag">Logic Boards</span>
            <span class="platform-tag">Mobile SoCs</span>
            <span class="platform-tag">Graphics Modules</span>
            <span class="platform-tag">Compact Memory</span>
          </div>
        </button>
      </div>

      <button id="openAssembleBtn" class="platform-card assemble-menu-card" type="button">
        <div class="assemble-menu-row">
          <div class="assemble-menu-main">
            <span class="platform-icon">⚡</span>
            <div>
              <div class="assemble-kicker"><span class="cyber-live-dot"></span> LIVE HARDWARE SANDBOX</div>
              <h2>Assemble Your Rig</h2>
              <p>Snap CPUs, GPUs, memory &amp; storage straight onto the live PCB — watch power rails, buses &amp; specs ignite in real time.</p>
            </div>
          </div>
          <span id="assembleMoboCount" class="platform-count">10 Motherboards</span>
        </div>
      </button>
    </div>
  </div>

  <div class="app-shell">
    <header class="topbar">
      <div class="topbar-left">
        <div class="brand-logo">
          <span class="logo-mark">⊞</span>
          <div>
            <span class="logo-title">DYNAMIC PCB</span>
            <span class="logo-sub">beauty of Hardware</span>
          </div>
        </div>
        <button id="platformSwitchBtn" class="platform-pill" title="Switch between PC Components, Mobile Devices, or Assemble">
          <span id="platformPillLabel">🖥 PC Components</span> ▾
        </button>
        <button id="topAssembleBtn" class="platform-pill" title="Open Compatible Motherboard Assemble Builder">
          🔧 Assemble
        </button>
      </div>

      <div class="topbar-center">
        <div id="hardwareMenu" class="hardware-menu" aria-label="Hardware Selection Menu">
          <div id="boardTypeTabs" class="board-tabs" role="tablist" aria-label="Hardware Category"></div>
          <select id="boardModelSelect" class="model-select" aria-label="Select Hardware Model"></select>
        </div>
      </div>

      <div class="topbar-actions">
        <div class="zoom-group" aria-label="Zoom Controls">
          <button id="zoomOutBtn" class="zoom-btn" title="Zoom Out (-)">−</button>
          <span id="zoomReadout" class="zoom-readout">100%</span>
          <button id="zoomInBtn" class="zoom-btn" title="Zoom In (+)">+</button>
          <button id="zoomFitBtn" class="zoom-btn" title="Fit to View (F)">Fit</button>
        </div>
        <button id="toggleSpecsBtn" class="icon-btn" title="Toggle Inspector Panel">ℹ</button>
      </div>
    </header>

    <div id="workspaceShell" class="workspace">
      <main class="viewport-area">
        <div id="pcbStage" class="pcb-stage">
          <svg id="pcbSvg" class="pcb-svg-root" xmlns="http://www.w3.org/2000/svg"></svg>
        </div>

        <section class="board-overlay" aria-live="polite">
          <div class="overlay-badges">
            <span id="overlayType" class="badge accent">—</span>
            <span id="overlayFormFactor" class="badge">—</span>
            <span id="overlayLayers" class="badge">—</span>
          </div>
          <h1 id="overlayTitle" class="overlay-title">Board Map</h1>
          <p id="overlaySubtitle" class="overlay-sub">—</p>
        </section>

        <div class="bus-legend-pill" aria-label="Circuit Bus Color Legend">
          <span class="legend-item"><i class="legend-dot" style="background:#f59e0b"></i>Power</span>
          <span class="legend-item"><i class="legend-dot" style="background:#38bdf8"></i>Memory</span>
          <span class="legend-item"><i class="legend-dot" style="background:#a78bfa"></i>PCIe</span>
          <span class="legend-item"><i class="legend-dot" style="background:#10b981"></i>Data/Fabric</span>
          <span class="legend-item"><i class="legend-dot" style="background:#fb7185"></i>Storage</span>
          <span class="legend-item"><i class="legend-dot" style="background:#facc15"></i>Clock/Ctrl</span>
          <span class="legend-item"><i class="legend-dot" style="background:#2dd4bf"></i>I/O &amp; Audio</span>
        </div>

        <div id="pcbTooltip" class="pcb-tooltip" hidden></div>
        <div id="slotQuickPicker" class="slot-quick-picker" hidden></div>

        <button id="secretLithoBtn" class="secret-litho-btn secret-litho-stage" type="button" title="Secret Fab Lab: How Lithography, Wafers &amp; Components Work (Shortcut: L)">
          <span class="secret-pad-dot"></span>
          <span class="secret-pad-code">TP_λ</span>
          <span class="secret-pad-reveal">Fab &amp; Wafer Lab</span>
        </button>

        <div class="controls-dock">
          <div class="dock-section">
            <span class="dock-label">View</span>
            <button id="layerXrayBtn" class="ctrl-pill" title="X-Ray through Heatsinks (X)">
              <span class="dot"></span> X-Ray Heatsinks
            </button>
            <button id="layerSilkBtn" class="ctrl-pill active" title="Toggle Silkscreen Labels">
              Silkscreen
            </button>
            <button id="layerViasBtn" class="ctrl-pill active" title="Toggle Micro-Vias">
              Vias
            </button>
            <button id="layerFlowBtn" class="ctrl-pill flow-pill active" title="Animate Signal & Power Flow">
              <span class="dot"></span> Signal Flow
            </button>
          </div>

          <div class="dock-divider"></div>

          <div class="dock-section">
            <span class="dock-label">Finish</span>
            <select id="pcbThemeSelect" class="compact-select" aria-label="PCB Solder Mask Theme">
              <option value="emerald">Emerald Green</option>
              <option value="obsidian">Obsidian Matte</option>
              <option value="cobalt">Cobalt Blue</option>
              <option value="crimson">Crimson Red</option>
              <option value="blueprint">CAD Blueprint</option>
            </select>
          </div>
        </div>
      </main>

      <aside id="specsSidebar" class="sidebar right-sidebar">
        <div class="inspector-head">
          <h2>Board Inspector</h2>
          <button id="clearSelectionBtn" class="clear-sel-btn" hidden>Clear Selection</button>
        </div>
        <div id="inspectorHost"></div>
      </aside>
    </div>
  </div>

  <!-- Secret Lithography, Wafers & Component Fabrication Lab Modal -->
  <div id="lithoModal" class="litho-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="lithoModalTitle" hidden>
    <div class="litho-modal-shell">
      <div class="litho-modal-header">
        <div class="litho-header-left">
          <span class="litho-secret-pill">SECRET FAB LAB • PHOTOLITHOGRAPHY, 300MM WAFERS &amp; SILICON STACK</span>
          <h2 id="lithoModalTitle">How Lithography &amp; Hardware Fabrication Work</h2>
          <p class="litho-header-sub">Explore how UV/EUV light patterns silicon wafers and builds Motherboards, CPUs, GPUs, RAM, and NVMe SSDs.</p>
        </div>
        <button id="closeLithoModalBtn" class="litho-close-btn" type="button" title="Close Fab Lab (Esc)">✕</button>
      </div>

      <div id="lithoTabBar" class="litho-tab-bar" role="tablist" aria-label="Lithography Lab Sections">
        <button class="litho-tab-btn active" data-litho-tab="process" type="button">⚡ How Lithography Works</button>
        <button class="litho-tab-btn" data-litho-tab="wafers" type="button">💿 Silicon Wafers (300mm)</button>
        <button class="litho-tab-btn" data-litho-tab="forge" type="button">🔬 Make a Wafer</button>
        <button class="litho-tab-btn" data-litho-tab="pcb" type="button">🟩 How PCBs Are Made</button>
        <button class="litho-tab-btn" data-litho-tab="components" type="button">🧩 Motherboard → CPU → GPU → RAM</button>
      </div>

      <div id="lithoBody" class="litho-modal-body"></div>
    </div>
  </div>
`;
