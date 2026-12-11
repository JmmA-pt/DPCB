export const BOARD_MAP_CSS = `
:root {
  --bg-app: #070b12;
  --bg-panel: rgba(12, 17, 27, 0.94);
  --bg-elevated: rgba(22, 30, 46, 0.90);
  --bg-card: rgba(17, 24, 39, 0.80);
  --border-subtle: rgba(255, 255, 255, 0.09);
  --border-strong: rgba(56, 189, 248, 0.48);
  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  --accent: #38bdf8;
  --emerald: #10b981;
  --shadow-lg: 0 22px 52px rgba(0, 0, 0, 0.62);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--bg-app);
  color: var(--text-primary);
  font-family: 'Segoe UI', Inter, system-ui, -apple-system, sans-serif;
  font-size: 14px;
  -webkit-font-smoothing: antialiased;
}

.app-shell {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
}

/* Top Bar */
.topbar {
  min-height: 56px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding: 6px 14px;
  background: linear-gradient(180deg, rgba(10, 16, 30, 0.98), rgba(6, 10, 18, 0.96));
  border-bottom: 1px solid rgba(56, 189, 248, 0.24);
  box-shadow: 0 2px 24px rgba(0, 0, 0, 0.55), 0 1px 0 rgba(192, 132, 252, 0.16);
  z-index: 20;
}

.topbar-left,
.topbar-center,
.topbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-mark {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, #06b6d4, #7c3aed 55%, #10b981);
  background-size: 200% 200%;
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  border: 1px solid rgba(103, 232, 249, 0.45);
  box-shadow: 0 0 18px rgba(34, 211, 238, 0.42), 0 0 8px rgba(168, 85, 247, 0.35);
  animation: cyberLogoPulse 4.5s ease-in-out infinite;
}

.logo-title {
  display: block;
  font-weight: 900;
  font-size: 14.5px;
  letter-spacing: 0.16em;
  background: linear-gradient(90deg, #e0f2fe, #38bdf8, #c084fc);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.logo-sub {
  display: block;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #34d399;
  text-shadow: 0 0 10px rgba(52, 211, 153, 0.35);
}

/* Hardware Type + Model Selector Menu */
.hardware-menu {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.hardware-menu[hidden] {
  display: none !important;
}

.board-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
}

.board-tab-btn {
  border: none;
  background: transparent;
  color: var(--text-secondary);
  padding: 5px 11px;
  border-radius: 7px;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
}

.board-tab-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.08);
}

.board-tab-btn.active {
  background: linear-gradient(135deg, #0284c7, #0d9488);
  color: #fff;
}

.model-select {
  background: rgba(15, 23, 42, 0.95);
  color: var(--text-primary);
  border: 1px solid rgba(56, 189, 248, 0.38);
  border-radius: 9px;
  padding: 6px 12px;
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  outline: none;
  cursor: pointer;
  min-width: 220px;
}

.model-select:focus {
  border-color: var(--accent);
}

.icon-btn,
.zoom-btn {
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--text-primary);
  border-radius: 8px;
  cursor: pointer;
  font: inherit;
  transition: all 0.15s ease;
}

.icon-btn {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  font-size: 15px;
}

.zoom-group {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 3px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
}

.zoom-btn {
  border: none;
  background: transparent;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 700;
  color: var(--text-secondary);
}

.zoom-btn:hover,
.icon-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.10);
}

.zoom-readout {
  min-width: 44px;
  text-align: center;
  font-size: 11.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--accent);
}

/* Main Workspace (Wider Right Inspector Panel) */
.workspace {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 440px;
  position: relative;
  overflow: hidden;
}

.workspace.hide-right {
  grid-template-columns: 1fr 0px;
}

.sidebar {
  background: var(--bg-panel);
  backdrop-filter: blur(18px);
  border-left: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow-y: auto;
  padding: 16px;
  gap: 14px;
  z-index: 10;
}

/* Center 2D PCB Viewport */
.viewport-area {
  position: relative;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background-color: #05080e;
  background-image:
    radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.07), transparent 65%),
    linear-gradient(rgba(255, 255, 255, 0.028) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.028) 1px, transparent 1px);
  background-size: 100% 100%, 32px 32px, 32px 32px;
}

.pcb-stage {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  cursor: grab;
  user-select: none;
  touch-action: none;
}

/* Animated UV Lithography Backdrop */
.mfg-backdrop {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
  opacity: 0.28;
}

.start-menu-backdrop .mfg-backdrop {
  opacity: 0.36;
}

.start-menu-shell {
  position: relative;
  z-index: 2;
}

.mfg-backdrop-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.uv-scan-carriage {
  animation: uvScanSweep 8.5s ease-in-out infinite;
}

.uv-trace-pulse {
  stroke-dasharray: 12 18;
  animation: uvTraceFlow 4.2s linear infinite;
}

.uv-lens-ring {
  transform-origin: center;
  animation: uvPulseGlow 4.5s ease-in-out infinite;
}

@keyframes uvScanSweep {
  0%, 100% {
    transform: translateX(-220px);
  }
  50% {
    transform: translateX(220px);
  }
}

@keyframes uvTraceFlow {
  from {
    stroke-dashoffset: 60;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes uvPulseGlow {
  0%, 100% {
    opacity: 0.55;
  }
  50% {
    opacity: 0.95;
  }
}

.pcb-stage:active {
  cursor: grabbing;
}

.pcb-svg-root {
  width: 100%;
  height: 100%;
  display: block;
}

/* PCB Interactive SVG States */
.pcb-comp {
  cursor: pointer;
  transition: opacity 0.18s ease, filter 0.18s ease;
}

.pcb-comp:hover {
  filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.6));
}

.pcb-comp.is-selected {
  filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.95));
}

.pcb-comp.is-slot-target:hover {
  filter: drop-shadow(0 0 12px rgba(52, 211, 153, 0.85));
}

.pcb-comp.is-dimmed {
  opacity: 0.26;
}

.pcb-trace-group {
  cursor: pointer;
  transition: opacity 0.18s ease, filter 0.18s ease;
}

.pcb-trace-group:hover {
  filter: drop-shadow(0 0 5px currentColor);
}

.pcb-trace-group.is-selected {
  filter: drop-shadow(0 0 7px currentColor);
}

.pcb-trace-group.is-dimmed {
  opacity: 0.14;
}

.pcb-trace-pulse {
  fill: none;
  stroke-linecap: round;
  stroke-dasharray: 8 22;
  animation: pcbFlow 1.35s linear infinite;
  pointer-events: none;
}

@keyframes pcbFlow {
  from {
    stroke-dashoffset: 60;
  }
  to {
    stroke-dashoffset: 0;
  }
}

.pcb-heatsink {
  transition: opacity 0.2s ease;
}

.xray-on .pcb-heatsink {
  opacity: 0.22;
}

/* Floating Overlays */
.board-overlay {
  position: absolute;
  top: 14px;
  left: 16px;
  max-width: 440px;
  pointer-events: none;
  padding: 10px 13px;
  border-radius: 12px;
  background: rgba(9, 13, 21, 0.80);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.09);
  z-index: 5;
}

.overlay-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 5px;
}

.badge {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
}

.badge.accent {
  background: rgba(16, 185, 129, 0.22);
  color: #6ee7b7;
}

.overlay-title {
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.01em;
}

.overlay-sub {
  font-size: 11.5px;
  color: var(--text-secondary);
  margin-top: 2px;
}

.bus-legend-pill {
  position: absolute;
  top: 14px;
  right: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px 10px;
  padding: 7px 11px;
  border-radius: 10px;
  background: rgba(9, 13, 21, 0.82);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-subtle);
  pointer-events: none;
  z-index: 5;
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  color: var(--text-secondary);
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.pcb-tooltip {
  position: absolute;
  pointer-events: none;
  padding: 7px 10px;
  border-radius: 9px;
  background: rgba(9, 13, 22, 0.94);
  border: 1px solid var(--border-strong);
  box-shadow: var(--shadow-lg);
  font-size: 11.5px;
  z-index: 30;
  max-width: 280px;
}

.pcb-tooltip strong {
  display: block;
  color: #f8fafc;
  font-size: 12px;
}

.pcb-tooltip span {
  display: block;
  color: var(--accent);
  font-size: 11px;
  margin-top: 2px;
}

/* Floating Quick Slot Chooser Popup on 2D Board */
.slot-quick-picker {
  position: absolute;
  z-index: 35;
  width: 310px;
  max-width: calc(100% - 24px);
  background: rgba(10, 15, 26, 0.97);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(52, 211, 153, 0.55);
  border-radius: 13px;
  padding: 12px;
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(56, 189, 248, 0.22);
}

.slot-quick-picker[hidden] {
  display: none !important;
}

.sqp-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.sqp-role {
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #6ee7b7;
}

.sqp-title {
  font-size: 13px;
  font-weight: 800;
  color: #f8fafc;
  line-height: 1.25;
}

.sqp-compat {
  font-size: 10.5px;
  color: #7dd3fc;
  margin-top: 2px;
}

.sqp-close {
  border: 1px solid rgba(148, 163, 184, 0.25);
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-secondary);
  width: 24px;
  height: 24px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 700;
  flex-shrink: 0;
}

.sqp-close:hover {
  color: #fff;
  border-color: var(--accent);
}

.sqp-options {
  display: flex;
  flex-direction: column;
  gap: 5px;
  max-height: 220px;
  overflow-y: auto;
}

.sqp-opt-btn {
  width: 100%;
  text-align: left;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  background: rgba(15, 23, 42, 0.85);
  color: var(--text-primary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.sqp-opt-btn:hover {
  border-color: var(--accent);
  background: rgba(30, 41, 59, 0.95);
}

.sqp-opt-btn.active {
  border-color: #34d399;
  background: rgba(16, 185, 129, 0.18);
}

.sqp-opt-sub {
  display: block;
  font-size: 10.5px;
  color: var(--text-secondary);
  margin-top: 1px;
}

/* Bottom Layer & Theme Dock */
.controls-dock {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  padding: 8px 12px;
  max-width: calc(100% - 24px);
  border-radius: 14px;
  background: rgba(9, 13, 22, 0.88);
  backdrop-filter: blur(16px);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-lg);
  z-index: 8;
}

.dock-section {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}

.dock-label {
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-right: 2px;
}

.dock-divider {
  width: 1px;
  height: 22px;
  background: var(--border-subtle);
}

.ctrl-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 9px;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.14s ease;
}

.ctrl-pill:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.09);
}

.ctrl-pill.active {
  background: rgba(56, 189, 248, 0.18);
  border-color: var(--border-strong);
  color: #e0f2fe;
}

.ctrl-pill.flow-pill.active {
  background: rgba(16, 185, 129, 0.22);
  border-color: rgba(16, 185, 129, 0.55);
  color: #d1fae5;
}

.ctrl-pill .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.compact-select {
  background: rgba(9, 13, 21, 0.92);
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
  border-radius: 8px;
  padding: 5px 8px;
  font: inherit;
  font-size: 11.5px;
  outline: none;
}

/* Right Inspector */
.inspector-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.inspector-head h2 {
  font-size: 15px;
  font-weight: 700;
}

.clear-sel-btn {
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-secondary);
  border-radius: 7px;
  padding: 3px 8px;
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}

.clear-sel-btn:hover {
  color: var(--text-primary);
  border-color: var(--accent);
}

.inspector-card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  padding: 13px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.insp-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.insp-title {
  font-size: 16px;
  font-weight: 800;
  line-height: 1.25;
}

.insp-desc {
  font-size: 12.2px;
  line-height: 1.5;
  color: var(--text-secondary);
}

.stat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
}

.stat-box {
  background: rgba(9, 13, 22, 0.72);
  border: 1px solid var(--border-subtle);
  border-radius: 9px;
  padding: 8px 9px;
}

.stat-label {
  display: block;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.stat-val {
  display: block;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--text-primary);
  margin-top: 2px;
  word-break: break-word;
}

.detail-section {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.detail-section h3 {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
}

.detail-row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.detail-row span {
  color: var(--text-secondary);
}

.detail-row strong {
  text-align: right;
  font-weight: 600;
}

.conn-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.conn-btn {
  width: 100%;
  text-align: left;
  padding: 8px 9px;
  border-radius: 9px;
  border: 1px solid var(--border-subtle);
  background: rgba(15, 23, 42, 0.68);
  color: var(--text-primary);
  font: inherit;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.conn-btn:hover {
  border-color: var(--accent);
  background: rgba(30, 41, 59, 0.9);
}

.conn-btn small {
  color: var(--accent);
  font-weight: 700;
  font-size: 10.5px;
  flex-shrink: 0;
}

.quick-tour-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 6px;
}

/* Platform Pill & Start Menu */
.platform-pill {
  border: 1px solid rgba(56, 189, 248, 0.35);
  background: rgba(14, 165, 233, 0.14);
  color: #bae6fd;
  border-radius: 999px;
  padding: 5px 12px;
  font: inherit;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.15s ease;
  white-space: nowrap;
}

.platform-pill:hover {
  background: rgba(14, 165, 233, 0.25);
  border-color: var(--accent);
  color: #fff;
}

.platform-pill.active {
  background: rgba(52, 211, 153, 0.16);
  border-color: rgba(52, 211, 153, 0.65);
  color: #6ee7b7;
}

.start-menu-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background-color: #03060d;
  background-image:
    radial-gradient(circle at 22% 20%, rgba(168, 85, 247, 0.16), transparent 48%),
    radial-gradient(circle at 78% 76%, rgba(14, 165, 233, 0.16), transparent 52%),
    radial-gradient(circle at 50% 38%, rgba(16, 185, 129, 0.12), transparent 62%),
    linear-gradient(rgba(56, 189, 248, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 189, 248, 0.04) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 100% 100%, 36px 36px, 36px 36px;
  backdrop-filter: blur(14px);
  display: grid;
  place-items: center;
  padding: 24px;
  overflow-x: hidden;
  overflow-y: auto;
}

.start-menu-backdrop::before {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.015) 0px,
    rgba(255, 255, 255, 0.015) 1px,
    transparent 1px,
    transparent 4px
  );
  pointer-events: none;
  z-index: 1;
}

.start-menu-backdrop::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 140px;
  background: linear-gradient(180deg, transparent, rgba(56, 189, 248, 0.07), rgba(192, 132, 252, 0.06), transparent);
  pointer-events: none;
  z-index: 1;
  animation: cyberScanline 7.5s linear infinite;
}

.start-menu-backdrop[hidden] {
  display: none;
}

.start-menu-shell {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 870px;
  background: linear-gradient(160deg, rgba(10, 16, 29, 0.94), rgba(7, 11, 20, 0.97));
  border: 1px solid rgba(56, 189, 248, 0.36);
  border-radius: 20px;
  padding: 32px;
  box-shadow:
    0 26px 70px rgba(0, 0, 0, 0.8),
    0 0 38px rgba(56, 189, 248, 0.14),
    inset 0 1px 0 rgba(125, 211, 252, 0.18);
  animation: cyberShellIn 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
}

.start-menu-shell::before,
.start-menu-shell::after {
  content: '';
  position: absolute;
  width: 34px;
  height: 34px;
  pointer-events: none;
}

.start-menu-shell::before {
  top: 10px;
  left: 10px;
  border-top: 2px solid #22d3ee;
  border-left: 2px solid #22d3ee;
  border-top-left-radius: 8px;
  filter: drop-shadow(0 0 6px rgba(34, 211, 238, 0.6));
}

.start-menu-shell::after {
  bottom: 10px;
  right: 10px;
  border-bottom: 2px solid #c084fc;
  border-right: 2px solid #c084fc;
  border-bottom-right-radius: 8px;
  filter: drop-shadow(0 0 6px rgba(192, 132, 252, 0.6));
}

.start-menu-header {
  text-align: center;
  margin-bottom: 24px;
}

.cyber-hud-tag {
  letter-spacing: 0.16em;
  border-color: rgba(56, 189, 248, 0.48);
  box-shadow: 0 0 16px rgba(56, 189, 248, 0.16);
}

.cyber-hud-tag::after {
  content: ' _';
  color: #34d399;
  animation: cyberBlink 1.1s steps(2, start) infinite;
}

.start-menu-header h1,
.cyber-title {
  font-size: 38px;
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-top: 10px;
  background: linear-gradient(95deg, #f0f9ff 0%, #38bdf8 26%, #c084fc 54%, #34d399 78%, #f0f9ff 100%);
  background-size: 240% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 0 18px rgba(56, 189, 248, 0.38));
  animation: cyberGradientShift 6s linear infinite;
}

.start-menu-header p,
.cyber-subtitle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #a5f3fc;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  margin-top: 8px;
  text-shadow: 0 0 14px rgba(56, 189, 248, 0.45);
  animation: cyberSubPulse 3.6s ease-in-out infinite;
}

.cyber-subtitle::before,
.cyber-subtitle::after {
  content: '';
  width: 34px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #38bdf8, #c084fc);
  opacity: 0.78;
}

.cyber-subtitle::after {
  background: linear-gradient(90deg, #c084fc, #38bdf8, transparent);
}

.platform-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.platform-card {
  position: relative;
  overflow: hidden;
  text-align: left;
  background: linear-gradient(155deg, rgba(16, 24, 42, 0.9), rgba(10, 15, 28, 0.94));
  border: 1px solid rgba(56, 189, 248, 0.2);
  border-radius: 16px;
  padding: 22px;
  color: var(--text-primary);
  font: inherit;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}

.platform-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -130%;
  width: 75%;
  height: 100%;
  background: linear-gradient(105deg, transparent, rgba(56, 189, 248, 0.14), rgba(192, 132, 252, 0.12), transparent);
  transform: skewX(-18deg);
  transition: left 0.55s ease;
  pointer-events: none;
}

.platform-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 16px;
  right: 16px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.65), rgba(192, 132, 252, 0.55), transparent);
  opacity: 0.45;
  pointer-events: none;
}

.platform-card:hover::before {
  left: 145%;
}

.platform-card:hover {
  transform: translateY(-3px);
  border-color: #38bdf8;
  background: linear-gradient(155deg, rgba(22, 34, 58, 0.96), rgba(13, 21, 38, 0.98));
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.58), 0 0 24px rgba(56, 189, 248, 0.24);
}

.platform-card.mobile:hover {
  border-color: #34d399;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.58), 0 0 24px rgba(52, 211, 153, 0.24);
}

.platform-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.platform-icon {
  font-size: 26px;
  display: inline-block;
  transition: transform 0.24s ease, filter 0.24s ease;
}

.platform-card:hover .platform-icon {
  transform: scale(1.14) translateY(-2px);
  filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.65));
}

.platform-count {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.18);
  border: 1px solid rgba(56, 189, 248, 0.35);
  color: #7dd3fc;
}

.platform-card.mobile .platform-count {
  background: rgba(16, 185, 129, 0.2);
  border-color: rgba(52, 211, 153, 0.38);
  color: #6ee7b7;
}

.platform-card h2 {
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 0.02em;
}

.platform-card p {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--text-secondary);
}

.platform-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
}

.platform-tag {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(56, 189, 248, 0.08);
  border: 1px solid rgba(148, 163, 184, 0.16);
  color: #e2e8f0;
}

.assemble-menu-card {
  width: 100%;
  margin-top: 14px;
  padding: 18px 22px;
  border-color: rgba(52, 211, 153, 0.44);
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(56, 189, 248, 0.10), rgba(168, 85, 247, 0.10)), rgba(11, 18, 32, 0.94);
  animation: cyberBorderPulse 4s ease-in-out infinite;
}

.assemble-menu-card:hover {
  border-color: #34d399;
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.54), 0 0 28px rgba(52, 211, 153, 0.3);
}

.assemble-menu-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.assemble-menu-main {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1 1 380px;
}

.assemble-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  color: #6ee7b7;
  margin-bottom: 4px;
}

.cyber-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 10px #34d399;
  animation: cyberBeacon 1.6s ease-in-out infinite;
}

.assemble-menu-main h2 {
  margin: 0 0 4px;
}

.assemble-menu-main p {
  margin: 0;
}

@keyframes cyberLogoPulse {
  0%, 100% {
    background-position: 0% 50%;
    box-shadow: 0 0 16px rgba(34, 211, 238, 0.38), 0 0 8px rgba(168, 85, 247, 0.32);
  }
  50% {
    background-position: 100% 50%;
    box-shadow: 0 0 24px rgba(52, 211, 153, 0.56), 0 0 14px rgba(56, 189, 248, 0.45);
  }
}

@keyframes cyberScanline {
  0% {
    transform: translateY(-160px);
  }
  100% {
    transform: translateY(105vh);
  }
}

@keyframes cyberShellIn {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes cyberGradientShift {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 240% 50%;
  }
}

@keyframes cyberSubPulse {
  0%, 100% {
    opacity: 0.85;
  }
  50% {
    opacity: 1;
    text-shadow: 0 0 20px rgba(56, 189, 248, 0.7), 0 0 8px rgba(192, 132, 252, 0.45);
  }
}

@keyframes cyberBlink {
  to {
    visibility: hidden;
  }
}

@keyframes cyberBorderPulse {
  0%, 100% {
    box-shadow: 0 8px 26px rgba(0, 0, 0, 0.38), 0 0 12px rgba(52, 211, 153, 0.12);
  }
  50% {
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), 0 0 22px rgba(56, 189, 248, 0.24);
  }
}

@keyframes cyberBeacon {
  0%, 100% {
    transform: scale(0.95);
    opacity: 0.75;
    box-shadow: 0 0 6px currentColor;
  }
  50% {
    transform: scale(1.22);
    opacity: 1;
    box-shadow: 0 0 14px currentColor;
  }
}

/* Assemble Right Panel */
.assemble-box {
  display: grid;
  gap: 10px;
  margin-top: 4px;
}

.asm-step {
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 10px;
  padding: 10px;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.asm-step.is-active-slot {
  border-color: rgba(52, 211, 153, 0.75);
  background: rgba(16, 185, 129, 0.09);
}

.asm-step-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 7px;
}

.asm-step-title {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-main);
}

.asm-compat-tag {
  font-size: 10px;
  font-weight: 700;
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.28);
  border-radius: 999px;
  padding: 2px 7px;
  max-width: 195px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.asm-slot-list {
  display: grid;
  gap: 7px;
}

.asm-slot-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px 8px;
  border-radius: 8px;
  background: rgba(2, 6, 23, 0.45);
  border: 1px solid rgba(148, 163, 184, 0.12);
}

.asm-slot-row.is-active-slot {
  border-color: rgba(52, 211, 153, 0.72);
  background: rgba(16, 185, 129, 0.11);
}

.asm-slot-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11px;
  color: var(--text-secondary);
}

.asm-slot-label-row strong {
  color: #e2e8f0;
  font-weight: 700;
}

.asm-select-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.asm-select {
  flex: 1 1 auto;
  min-width: 0;
  background: rgba(2, 6, 23, 0.85);
  color: var(--text-primary);
  border: 1px solid rgba(148, 163, 184, 0.24);
  border-radius: 8px;
  padding: 7px 9px;
  font-size: 12px;
  font-weight: 600;
}

.asm-inspect-btn,
.asm-focus-btn {
  flex: 0 0 auto;
  background: rgba(56, 189, 248, 0.12);
  color: #7dd3fc;
  border: 1px solid rgba(56, 189, 248, 0.34);
  border-radius: 8px;
  padding: 6px 8px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.asm-focus-btn {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-secondary);
  border-color: var(--border-subtle);
}

.asm-inspect-btn:hover,
.asm-focus-btn:hover {
  background: rgba(56, 189, 248, 0.22);
  color: #fff;
}

.asm-back-btn {
  width: 100%;
  margin-bottom: 4px;
  padding: 8px 12px;
  border-radius: 9px;
  background: rgba(52, 211, 153, 0.14);
  border: 1px solid rgba(52, 211, 153, 0.42);
  color: #6ee7b7;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  text-align: center;
}

.asm-back-btn:hover {
  background: rgba(52, 211, 153, 0.24);
}

.asm-hint-banner {
  padding: 8px 10px;
  border-radius: 9px;
  background: rgba(56, 189, 248, 0.09);
  border: 1px solid rgba(56, 189, 248, 0.25);
  font-size: 11.5px;
  color: #bae6fd;
  line-height: 1.4;
}

.asm-totals-card {
  border-radius: 11px;
  padding: 11px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(56, 189, 248, 0.10)), rgba(9, 14, 24, 0.9);
  border: 1px solid rgba(52, 211, 153, 0.42);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.asm-totals-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.asm-totals-head h4 {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #6ee7b7;
}

.asm-psu-badge {
  font-size: 10px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(245, 158, 11, 0.18);
  border: 1px solid rgba(245, 158, 11, 0.45);
  color: #fcd34d;
}

.asm-totals-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}

.asm-total-box {
  background: rgba(2, 6, 23, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 8px;
  padding: 7px 9px;
}

.asm-total-box span {
  display: block;
  font-size: 9.8px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.asm-total-box strong {
  display: block;
  font-size: 13.5px;
  font-weight: 800;
  color: #f8fafc;
  margin-top: 2px;
}

.asm-total-box small {
  display: block;
  font-size: 10px;
  color: var(--accent);
  margin-top: 1px;
}

.asm-price-hero {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.16), rgba(14, 165, 233, 0.14), rgba(168, 85, 247, 0.12));
  border: 1px solid rgba(56, 189, 248, 0.36);
  border-radius: 9px;
  padding: 9px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.asm-price-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.asm-price-label {
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #a5f3fc;
}

.asm-price-main {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.asm-price-val {
  font-size: 21px;
  font-weight: 900;
  letter-spacing: -0.02em;
  color: #f8fafc;
  text-shadow: 0 0 14px rgba(56, 189, 248, 0.38);
}

.asm-trend-badge {
  font-size: 10px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 999px;
  letter-spacing: 0.03em;
}

.asm-trend-badge.up {
  background: rgba(244, 63, 94, 0.18);
  border: 1px solid rgba(251, 113, 133, 0.45);
  color: #fda4af;
}

.asm-trend-badge.down {
  background: rgba(16, 185, 129, 0.2);
  border: 1px solid rgba(52, 211, 153, 0.45);
  color: #6ee7b7;
}

.asm-trend-badge.flat {
  background: rgba(56, 189, 248, 0.16);
  border: 1px solid rgba(56, 189, 248, 0.4);
  color: #7dd3fc;
}

.asm-trend-select {
  background: rgba(2, 6, 23, 0.88);
  color: #e2e8f0;
  border: 1px solid rgba(56, 189, 248, 0.35);
  border-radius: 7px;
  padding: 3px 7px;
  font: inherit;
  font-size: 10.5px;
  font-weight: 700;
  cursor: pointer;
}

.asm-price-breakdown {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.asm-price-chip {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 5px;
  background: rgba(2, 6, 23, 0.65);
  border: 1px solid rgba(148, 163, 184, 0.18);
  color: #cbd5e1;
}

/* ======================== SECRET LITHOGRAPHY BUTTON & LAB MODAL ======================== */
.secret-litho-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 999px;
  border: 1px dashed rgba(192, 132, 252, 0.34);
  background: rgba(15, 23, 42, 0.56);
  color: rgba(192, 132, 252, 0.72);
  font: inherit;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  cursor: pointer;
  opacity: 0.48;
  transition: opacity 0.22s ease, transform 0.2s ease, border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
  backdrop-filter: blur(10px);
}

.secret-litho-stage {
  position: absolute;
  right: 16px;
  bottom: 16px;
  z-index: 9;
}

.secret-litho-menu {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 4;
}

.secret-pad-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #eab308;
  color: #eab308;
  box-shadow: 0 0 8px rgba(234, 179, 8, 0.7);
  flex-shrink: 0;
  animation: cyberBeacon 2.2s ease-in-out infinite;
}

.secret-pad-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.secret-pad-reveal {
  max-width: 0;
  overflow: hidden;
  white-space: nowrap;
  opacity: 0;
  transition: max-width 0.28s ease, opacity 0.22s ease;
}

.secret-litho-btn:hover,
.secret-litho-btn:focus-visible {
  opacity: 1;
  transform: translateY(-1px);
  border-style: solid;
  border-color: rgba(192, 132, 252, 0.85);
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.24), rgba(56, 189, 248, 0.2));
  color: #f5f3ff;
  box-shadow: 0 0 22px rgba(168, 85, 247, 0.45), 0 0 0 1px rgba(56, 189, 248, 0.25);
  outline: none;
}

.secret-litho-btn:hover .secret-pad-dot,
.secret-litho-btn:focus-visible .secret-pad-dot {
  background: #c084fc;
  box-shadow: 0 0 10px #c084fc;
}

.secret-litho-btn:hover .secret-pad-reveal,
.secret-litho-btn:focus-visible .secret-pad-reveal {
  max-width: 170px;
  opacity: 1;
}

.litho-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(4, 7, 13, 0.86);
  backdrop-filter: blur(16px);
  display: grid;
  place-items: center;
  padding: 20px;
}

.litho-modal-backdrop[hidden] {
  display: none !important;
}

.litho-modal-shell {
  width: min(1360px, 96vw);
  height: min(920px, calc(100vh - 28px));
  background: radial-gradient(circle at 18% 0%, rgba(168, 85, 247, 0.14), transparent 44%),
              radial-gradient(circle at 86% 0%, rgba(56, 189, 248, 0.12), transparent 46%),
              rgba(10, 15, 25, 0.98);
  border: 1px solid rgba(192, 132, 252, 0.36);
  border-radius: 18px;
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.82), 0 0 0 1px rgba(56, 189, 248, 0.14);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.litho-modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 22px 14px;
  border-bottom: 1px solid var(--border-subtle);
  background: rgba(9, 13, 22, 0.85);
}

.litho-secret-pill {
  display: inline-block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(168, 85, 247, 0.2);
  border: 1px solid rgba(192, 132, 252, 0.45);
  color: #e9d5ff;
  margin-bottom: 6px;
}

.litho-modal-header h2 {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.01em;
}

.litho-header-sub {
  font-size: 12.5px;
  color: var(--text-secondary);
  margin-top: 3px;
}

.litho-close-btn {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-primary);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  flex-shrink: 0;
}

.litho-close-btn:hover {
  border-color: #c084fc;
  background: rgba(168, 85, 247, 0.22);
}

.litho-tab-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 22px;
  background: rgba(15, 23, 42, 0.6);
  border-bottom: 1px solid var(--border-subtle);
}

.litho-tab-btn {
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
  border-radius: 9px;
  padding: 7px 14px;
  font: inherit;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
}

.litho-tab-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.08);
}

.litho-tab-btn.active {
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.34), rgba(14, 165, 233, 0.3));
  border-color: rgba(192, 132, 252, 0.72);
  color: #f8fafc;
}

.litho-modal-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px 22px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.litho-grid-2 {
  display: grid;
  grid-template-columns: 1.75fr 1fr;
  gap: 18px;
  align-items: start;
}

.litho-card {
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  padding: 15px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.litho-card h3 {
  font-size: 14.5px;
  font-weight: 800;
  color: #f8fafc;
}

.litho-card p {
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--text-secondary);
}

.litho-stage-box {
  background: radial-gradient(circle at 50% 0%, rgba(168, 85, 247, 0.14), rgba(5, 8, 14, 0.96) 72%);
  border: 1px solid rgba(129, 140, 248, 0.28);
  border-radius: 12px;
  overflow: hidden;
}

.litho-stage-box svg {
  width: 100%;
  height: auto;
  max-height: 560px;
  display: block;
}

.litho-pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.litho-pill-btn {
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
  border-radius: 8px;
  padding: 6px 10px;
  font: inherit;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
}

.litho-pill-btn:hover {
  color: var(--text-primary);
  border-color: rgba(56, 189, 248, 0.45);
}

.litho-pill-btn.active {
  background: rgba(56, 189, 248, 0.18);
  border-color: rgba(56, 189, 248, 0.72);
  color: #e0f2fe;
}

.litho-pill-btn.euv.active {
  background: rgba(168, 85, 247, 0.24);
  border-color: rgba(192, 132, 252, 0.78);
  color: #f3e8ff;
}

.litho-transport {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
}

.litho-kv-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.litho-kv {
  background: rgba(9, 13, 22, 0.76);
  border: 1px solid var(--border-subtle);
  border-radius: 9px;
  padding: 8px 10px;
}

.litho-kv span {
  display: block;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.litho-kv strong {
  display: block;
  font-size: 12.5px;
  font-weight: 700;
  color: #f1f5f9;
  margin-top: 2px;
}

.litho-formula-box {
  background: rgba(30, 27, 75, 0.42);
  border: 1px solid rgba(168, 85, 247, 0.35);
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 12px;
  color: #e9d5ff;
  line-height: 1.5;
}

.litho-formula-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 800;
  color: #7dd3fc;
}

.litho-wafer-die {
  cursor: pointer;
  transition: opacity 0.14s ease, stroke-width 0.14s ease;
}

.litho-wafer-die:hover {
  opacity: 0.92;
  stroke: #ffffff;
  stroke-width: 1.4;
}

.litho-wafer-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 11px;
  color: var(--text-secondary);
}

.litho-wafer-legend span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.litho-swatch {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  display: inline-block;
}

.litho-slider-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
}

.litho-slider-row input[type="range"] {
  flex: 1;
  accent-color: #a855f7;
}

.litho-steps-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.litho-step-item {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 8px 10px;
  border-radius: 9px;
  background: rgba(9, 13, 22, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 12px;
  line-height: 1.45;
  color: var(--text-secondary);
}

.litho-step-num {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(56, 189, 248, 0.18);
  border: 1px solid rgba(56, 189, 248, 0.45);
  color: #7dd3fc;
  display: grid;
  place-items: center;
  font-size: 11px;
  font-weight: 800;
  flex-shrink: 0;
}

.litho-jump-row {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.litho-jump-btn {
  border: 1px solid rgba(16, 185, 129, 0.42);
  background: rgba(16, 185, 129, 0.14);
  color: #6ee7b7;
  border-radius: 8px;
  padding: 6px 10px;
  font: inherit;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
}

.litho-jump-btn:hover {
  background: rgba(16, 185, 129, 0.25);
  color: #fff;
}

@keyframes lithoBeamPulse {
  0%, 100% {
    opacity: 0.42;
  }
  50% {
    opacity: 0.92;
  }
}

.litho-beam-anim {
  animation: lithoBeamPulse 1.6s ease-in-out infinite;
}

/* Interactive Make-a-Wafer Foundry Lab */
.wafer-forge-stations {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 7px;
}

.wafer-forge-station {
  border: 1px solid var(--border-subtle);
  background: rgba(9, 13, 22, 0.72);
  color: var(--text-secondary);
  border-radius: 9px;
  padding: 8px 9px;
  text-align: left;
  font: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.16s ease;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.wafer-forge-station:hover {
  border-color: rgba(56, 189, 248, 0.55);
  color: var(--text-primary);
}

.wafer-forge-station.active {
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.28), rgba(56, 189, 248, 0.22));
  border-color: rgba(192, 132, 252, 0.85);
  color: #f8fafc;
  box-shadow: 0 0 18px rgba(168, 85, 247, 0.25);
}

.wafer-forge-station.done {
  border-color: rgba(52, 211, 153, 0.55);
}

.wafer-forge-station small {
  font-size: 9.5px;
  font-weight: 700;
  color: #34d399;
}

.wafer-forge-progress {
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.wafer-forge-progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #38bdf8, #a855f7, #34d399);
  transition: width 0.28s ease;
}

.wafer-forge-cta {
  border: 1px solid rgba(52, 211, 153, 0.72);
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.34), rgba(14, 165, 233, 0.28));
  color: #f8fafc;
  border-radius: 10px;
  padding: 10px 14px;
  font: inherit;
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.wafer-forge-cta:hover {
  transform: translateY(-1px);
  box-shadow: 0 0 22px rgba(52, 211, 153, 0.36);
}

.wafer-grade-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.2);
  border: 1px solid rgba(52, 211, 153, 0.55);
  color: #6ee7b7;
}

@keyframes waferBeamSweep {
  0%, 100% {
    transform: translateX(-85px);
  }
  50% {
    transform: translateX(85px);
  }
}

.wafer-scanner-sweep {
  animation: waferBeamSweep 2.6s ease-in-out infinite;
}

@media (max-width: 900px) {
  .litho-grid-2 {
    grid-template-columns: 1fr;
  }
  .wafer-forge-stations {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .platform-grid {
    grid-template-columns: 1fr;
  }
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.25);
  border-radius: 999px;
}

@media (max-width: 960px) {
  .workspace {
    grid-template-columns: 1fr 0px;
  }
  .workspace:not(.hide-right) .right-sidebar {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: min(420px, 92vw);
  }
  .bus-legend-pill {
    display: none;
  }
  .secret-litho-stage {
    bottom: 72px;
  }
}
`;
