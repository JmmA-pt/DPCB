"""CSS styling, GLSL DKM realism shader injector, textures, and enclosed 3D garage studio."""

from __future__ import annotations

SHOWROOM_CSS = r"""
:root {
  --bg-app: #080b11;
  --bg-panel: rgba(13, 17, 26, 0.84);
  --bg-elevated: rgba(24, 31, 46, 0.78);
  --bg-card: rgba(20, 26, 39, 0.72);
  --bg-card-hover: rgba(31, 41, 61, 0.88);
  --border-subtle: rgba(255, 255, 255, 0.09);
  --border-strong: rgba(56, 189, 248, 0.45);
  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  --accent: #38bdf8;
  --accent-strong: #0284c7;
  --amber: #f59e0b;
  --emerald: #10b981;
  --danger: #ef4444;
  --shadow-lg: 0 20px 50px rgba(0, 0, 0, 0.55);
  --radius-md: 12px;
  --radius-lg: 16px;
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
  height: 54px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background: rgba(10, 14, 22, 0.94);
  border-bottom: 1px solid var(--border-subtle);
  z-index: 20;
}

.topbar-left,
.topbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-mark {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: linear-gradient(135deg, #0ea5e9, #2563eb);
  color: #fff;
  font-size: 15px;
  box-shadow: 0 0 16px rgba(14, 165, 233, 0.45);
}

.logo-title {
  display: block;
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.14em;
}

.logo-sub {
  display: block;
  font-size: 9.5px;
  letter-spacing: 0.18em;
  color: var(--text-secondary);
}

.db-badge {
  margin-left: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  background: rgba(56, 189, 248, 0.12);
  color: var(--accent);
  border: 1px solid rgba(56, 189, 248, 0.25);
}

.icon-btn,
.nav-pill,
.action-btn {
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--text-primary);
  border-radius: 9px;
  cursor: pointer;
  font: inherit;
  transition: all 0.16s ease;
}

.icon-btn {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  font-size: 15px;
}

.nav-pill {
  padding: 6px 12px;
  font-size: 12.5px;
  font-weight: 600;
}

.action-btn {
  padding: 7px 14px;
  font-size: 12.5px;
  font-weight: 600;
}

.action-btn.primary {
  background: linear-gradient(135deg, #0284c7, #2563eb);
  border-color: rgba(56, 189, 248, 0.45);
  color: #fff;
}

.action-btn.primary:hover {
  filter: brightness(1.1);
}

.icon-btn:hover,
.nav-pill:hover,
.action-btn:hover {
  border-color: rgba(255, 255, 255, 0.22);
  background: rgba(38, 49, 71, 0.9);
}

/* Main Workspace */
.workspace {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 320px 1fr 300px;
  position: relative;
  overflow: hidden;
}

.workspace.hide-left {
  grid-template-columns: 0px 1fr 300px;
}

.workspace.hide-right {
  grid-template-columns: 320px 1fr 0px;
}

.workspace.hide-left.hide-right {
  grid-template-columns: 0px 1fr 0px;
}

/* Sidebars */
.sidebar {
  background: var(--bg-panel);
  backdrop-filter: blur(18px);
  border-right: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  z-index: 10;
}

.right-sidebar {
  border-right: none;
  border-left: 1px solid var(--border-subtle);
  overflow-y: auto;
  padding: 16px;
  gap: 16px;
}

.sidebar-header {
  padding: 12px;
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.search-wrap {
  position: relative;
}

.search-icon {
  position: absolute;
  left: 11px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  font-size: 14px;
  pointer-events: none;
}

.search-wrap input {
  width: 100%;
  padding: 9px 12px 9px 32px;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
  background: rgba(9, 12, 18, 0.78);
  color: var(--text-primary);
  font: inherit;
  font-size: 13px;
  outline: none;
}

.search-wrap input:focus {
  border-color: var(--accent);
}

.chips-row {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;
  scrollbar-width: thin;
}

.chip {
  flex-shrink: 0;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.chip:hover {
  background: rgba(255, 255, 255, 0.09);
  color: var(--text-primary);
}

.chip.active {
  background: rgba(56, 189, 248, 0.18);
  border-color: var(--accent);
  color: #e0f2fe;
}

.filter-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}

.filter-grid select:last-child {
  grid-column: 1 / -1;
}

select,
input[type="text"],
input[type="number"],
textarea {
  background: rgba(9, 12, 18, 0.85);
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
  border-radius: 8px;
  padding: 7px 9px;
  font: inherit;
  font-size: 12px;
  outline: none;
}

select:focus,
input:focus,
textarea:focus {
  border-color: var(--accent);
}

.catalog-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11.5px;
  color: var(--text-secondary);
}

.link-btn {
  background: none;
  border: none;
  color: var(--accent);
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
}

/* Car List */
.car-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.car-card {
  width: 100%;
  text-align: left;
  border: 1px solid var(--border-subtle);
  background: var(--bg-card);
  border-radius: var(--radius-md);
  padding: 10px 11px;
  display: grid;
  grid-template-columns: 8px 1fr auto;
  gap: 10px;
  align-items: center;
  cursor: pointer;
  color: inherit;
  transition: transform 0.12s ease, background 0.16s ease, border-color 0.16s ease;
}

.car-card:hover {
  background: var(--bg-card-hover);
  border-color: rgba(255, 255, 255, 0.2);
}

.car-card.active {
  background: linear-gradient(135deg, rgba(14, 165, 233, 0.2), rgba(30, 41, 59, 0.92));
  border-color: var(--accent);
  box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.25);
}

.car-swatch-bar {
  width: 6px;
  height: 36px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.car-card-main {
  min-width: 0;
}

.car-card-brand {
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 6px;
}

.car-card-model {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.car-card-sub {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 2px;
}

.car-card-metrics {
  text-align: right;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.car-card-hp {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--accent);
}

.car-card-accel {
  font-size: 11px;
  color: var(--text-secondary);
}

.custom-tag {
  font-size: 9px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(16, 185, 129, 0.2);
  color: var(--emerald);
  border: 1px solid rgba(16, 185, 129, 0.4);
}

/* 3D Viewport Area */
.viewport-area {
  position: relative;
  min-width: 0;
  min-height: 0;
  background: #060910;
  overflow: hidden;
}

.canvas-host {
  width: 100%;
  height: 100%;
  cursor: grab;
}

.canvas-host:active {
  cursor: grabbing;
}

.viewport-status {
  position: absolute;
  inset: 50% auto auto 50%;
  transform: translate(-50%, -50%);
  padding: 14px 22px;
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid var(--border-strong);
  color: var(--text-primary);
  font-weight: 600;
  z-index: 15;
}

/* Hero Overlay */
.hero-overlay {
  position: absolute;
  top: 18px;
  left: 20px;
  max-width: 460px;
  pointer-events: none;
  z-index: 5;
  padding: 12px 14px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(10, 14, 22, 0.72), rgba(10, 14, 22, 0.35));
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

body.light-studio .hero-overlay {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.85), rgba(241, 245, 249, 0.68));
  color: #0f172a;
  border-color: rgba(15, 23, 42, 0.12);
}

body.light-studio .hero-engine,
body.light-studio .hero-desc {
  color: #334155;
}

.hero-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}

.badge {
  font-size: 10.5px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  letter-spacing: 0.04em;
}

.badge.accent {
  background: rgba(56, 189, 248, 0.24);
  color: #7dd3fc;
}

body.light-studio .badge.accent {
  background: #0284c7;
  color: #fff;
}

.badge.outline {
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: transparent;
}

.hero-title {
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.hero-engine {
  margin-top: 3px;
  font-size: 12.5px;
  font-weight: 600;
  color: #bae6fd;
}

.hero-desc {
  margin-top: 6px;
  font-size: 12px;
  line-height: 1.45;
  color: #cbd5e1;
}

/* Camera Presets Bar */
.camera-bar {
  position: absolute;
  top: 18px;
  right: 18px;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding: 5px;
  border-radius: 12px;
  background: rgba(10, 14, 22, 0.74);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border-subtle);
  z-index: 6;
}

.cam-btn {
  border: none;
  background: transparent;
  color: var(--text-secondary);
  padding: 6px 10px;
  border-radius: 8px;
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.cam-btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.08);
}

.cam-btn.active {
  background: var(--accent-strong);
  color: #fff;
}

/* Bottom Controls Dock */
.controls-dock {
  position: absolute;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  padding: 9px 14px;
  max-width: calc(100% - 24px);
  border-radius: 16px;
  background: rgba(10, 14, 22, 0.84);
  backdrop-filter: blur(18px);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-lg);
  z-index: 6;
}

.dock-section {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.dock-label {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.dock-divider {
  width: 1px;
  height: 24px;
  background: var(--border-subtle);
}

.swatch-row {
  display: flex;
  align-items: center;
  gap: 5px;
}

.swatch-btn {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.3);
  cursor: pointer;
  transition: transform 0.15s ease, border-color 0.15s ease;
}

.swatch-btn:hover {
  transform: scale(1.15);
}

.swatch-btn.active {
  border-color: #fff;
  box-shadow: 0 0 0 2px var(--accent);
}

.custom-color-wrap {
  position: relative;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1px dashed var(--text-secondary);
  display: grid;
  place-items: center;
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  overflow: hidden;
}

.custom-color-wrap input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.compact-select {
  padding: 5px 8px;
  font-size: 11.5px;
}

.ctrl-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 9px;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-secondary);
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.ctrl-pill:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.10);
}

.ctrl-pill.active {
  background: rgba(56, 189, 248, 0.18);
  border-color: var(--border-strong);
  color: #e0f2fe;
}

.ctrl-pill.garage-pill.active {
  background: rgba(245, 158, 11, 0.22);
  border-color: rgba(245, 158, 11, 0.58);
  color: #fef3c7;
}

.ctrl-pill.perf-pill.active {
  background: rgba(16, 185, 129, 0.20);
  border-color: rgba(16, 185, 129, 0.55);
  color: #d1fae5;
}

.ctrl-pill .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}

/* Right Specs Sidebar */
.specs-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.specs-header h2 {
  font-size: 15px;
  font-weight: 700;
}

.telemetry-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.stat-box {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 11px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.stat-box.highlight {
  background: rgba(14, 165, 233, 0.10);
  border-color: rgba(56, 189, 248, 0.28);
}

.stat-label {
  font-size: 10.5px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-secondary);
}

.stat-value {
  font-size: 15.5px;
  font-weight: 800;
  color: var(--text-primary);
}

.perf-bars,
.detail-rows {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.perf-bars h3,
.detail-rows h3 {
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--text-secondary);
}

.bar-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bar-head {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-secondary);
}

.bar-head span:last-child {
  font-weight: 700;
  color: var(--text-primary);
}

.bar-track {
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  width: 0%;
  border-radius: 999px;
  background: linear-gradient(90deg, #3b82f6, #38bdf8);
  transition: width 0.35s ease;
}

.bar-fill.cyan {
  background: linear-gradient(90deg, #06b6d4, #67e8f9);
}

.bar-fill.amber {
  background: linear-gradient(90deg, #ea580c, #fbbf24);
}

.bar-fill.emerald {
  background: linear-gradient(90deg, #059669, #34d399);
}

.detail-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 12.5px;
  padding-bottom: 7px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.detail-row span {
  color: var(--text-secondary);
}

.detail-row strong {
  text-align: right;
  font-weight: 600;
}

/* Modals */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(3, 6, 12, 0.78);
  backdrop-filter: blur(8px);
  display: grid;
  place-items: center;
  padding: 20px;
  z-index: 50;
}

.modal-backdrop[hidden] {
  display: none;
}

.modal-card {
  width: 100%;
  max-width: 720px;
  max-height: 90vh;
  overflow-y: auto;
  background: #0f141f;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 18px;
  padding: 20px;
  box-shadow: var(--shadow-lg);
}

.modal-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.modal-head h2 {
  font-size: 18px;
}

.close-modal-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
  cursor: pointer;
}

/* Live 3D Vehicle Designer Drawer & Spec DB Actions */
.modal-backdrop.designer-backdrop {
  background: transparent;
  backdrop-filter: none;
  display: flex;
  justify-content: flex-start;
  align-items: stretch;
  padding: 64px 12px 14px;
  pointer-events: none;
}

.modal-backdrop.designer-backdrop[hidden] {
  display: none;
}

.modal-card.designer-card {
  width: min(440px, 100%);
  max-width: 440px;
  max-height: 100%;
  background: rgba(12, 16, 26, 0.94);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(56, 189, 248, 0.28);
  padding: 16px;
  pointer-events: auto;
}

.designer-section {
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  padding: 11px 12px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.designer-section h3 {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--accent);
}

.range-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px 12px;
}

.range-field {
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 11px;
  color: var(--text-secondary);
}

.range-field.full-span {
  grid-column: 1 / -1;
}

.range-field span {
  display: flex;
  justify-content: space-between;
  gap: 6px;
}

.range-field strong {
  color: var(--text-primary);
  font-weight: 700;
}

.range-field input[type="range"] {
  width: 100%;
  accent-color: #38bdf8;
  cursor: pointer;
}

.check-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.check-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: rgba(9, 12, 18, 0.72);
  font-size: 11.5px;
  color: var(--text-primary);
  cursor: pointer;
}

.empty-catalog-card {
  margin: 14px 6px;
  padding: 18px 14px;
  border-radius: 12px;
  border: 1px dashed rgba(56, 189, 248, 0.35);
  background: rgba(14, 165, 233, 0.06);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.empty-catalog-card h3 {
  font-size: 14px;
  color: var(--text-primary);
}

.empty-catalog-card p {
  font-size: 12px;
  line-height: 1.45;
  color: var(--text-secondary);
}

.create-car-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 12px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 11.5px;
  color: var(--text-secondary);
}

.form-field.full-span {
  grid-column: 1 / -1;
}

.form-field input[type="file"] {
  background: rgba(9, 12, 18, 0.85);
  border: 1px dashed rgba(56, 189, 248, 0.35);
  border-radius: 8px;
  padding: 8px 10px;
  color: var(--text-primary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}

.form-field input[type="color"] {
  width: 100%;
  height: 34px;
  border: 1px solid var(--border-subtle);
  border-radius: 8px;
  background: rgba(9, 12, 18, 0.85);
  padding: 2px;
  cursor: pointer;
}

.field-hint {
  font-size: 11px;
  color: var(--text-muted);
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 6px;
}

.spec-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--border-subtle);
}

.spec-actions h3 {
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--text-secondary);
}

.spec-actions-row {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.file-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.action-btn.danger {
  border-color: rgba(239, 68, 68, 0.42);
  color: #fca5a5;
  background: rgba(127, 29, 29, 0.28);
}

.action-btn.danger:hover {
  border-color: #ef4444;
  background: rgba(185, 28, 28, 0.48);
  color: #fff;
}

.action-status {
  font-size: 11.5px;
  line-height: 1.4;
  color: #7dd3fc;
}

.action-status.error {
  color: #fca5a5;
}

@media (max-width: 640px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}

/* Custom Scrollbars */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.25);
  border-radius: 999px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(148, 163, 184, 0.45);
}

/* Responsive adjustments */
@media (max-width: 1120px) {
  .workspace {
    grid-template-columns: 270px 1fr 0px;
  }
  .workspace.hide-left {
    grid-template-columns: 0px 1fr 0px;
  }
  .hero-overlay {
    max-width: 340px;
  }
  .camera-bar {
    top: auto;
    bottom: 92px;
    right: 12px;
  }
}

@media (max-width: 820px) {
  .workspace {
    grid-template-columns: 0px 1fr 0px;
  }
  .workspace:not(.hide-left) .left-sidebar {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 290px;
  }
  .workspace:not(.hide-right) .right-sidebar {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 290px;
  }
  .hero-desc,
  .db-badge {
    display: none;
  }
}

/* Autopsy Mode & Realistic SVG Cutaway */
.ctrl-pill.autopsy-pill.active {
  background: rgba(244, 63, 94, 0.22);
  border-color: rgba(251, 113, 133, 0.6);
  color: #ffe4e6;
}

.autopsy-panel {
  position: absolute;
  top: 66px;
  right: 18px;
  width: 390px;
  max-width: calc(100% - 36px);
  max-height: calc(100% - 172px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: 16px;
  background: rgba(9, 13, 22, 0.90);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(56, 189, 248, 0.28);
  box-shadow: var(--shadow-lg);
  z-index: 8;
}

.autopsy-panel[hidden] {
  display: none;
}

.autopsy-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.autopsy-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.autopsy-title-wrap strong {
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.autopsy-badge {
  padding: 3px 7px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.1em;
  background: rgba(244, 63, 94, 0.2);
  color: #fda4af;
  border: 1px solid rgba(251, 113, 133, 0.4);
}

.autopsy-head-actions {
  display: flex;
  gap: 5px;
  flex-shrink: 0;
}

.autopsy-mini-btn {
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-primary);
  border-radius: 7px;
  padding: 4px 8px;
  font: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.autopsy-mini-btn:hover {
  background: rgba(56, 189, 248, 0.2);
  border-color: var(--border-strong);
}

.autopsy-sliders {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.autopsy-sliders.single {
  grid-template-columns: 1fr;
}

.autopsy-sliders label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11px;
  color: var(--text-secondary);
}

.autopsy-sliders label span {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.autopsy-sliders strong {
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}

.autopsy-sliders input[type="range"] {
  width: 100%;
  accent-color: #38bdf8;
  cursor: pointer;
}

.autopsy-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.autopsy-chip {
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-secondary);
  padding: 4px 8px;
  border-radius: 999px;
  font: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.14s ease;
}

.autopsy-chip:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.10);
}

.autopsy-chip.active {
  background: rgba(56, 189, 248, 0.22);
  border-color: var(--accent);
  color: #e0f2fe;
}

.autopsy-svg-host {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(56, 189, 248, 0.22);
  background: #060911;
}

.autopsy-svg-canvas {
  display: block;
  width: 100%;
  height: auto;
}

.autopsy-svg-canvas .svg-subsys {
  transition: opacity 0.2s ease, filter 0.2s ease;
}

.autopsy-svg-canvas .svg-subsys:hover,
.autopsy-svg-canvas .svg-subsys.is-focused {
  filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.55));
}

.autopsy-details,
.autopsy-modal-details {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 9px 10px;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid var(--border-subtle);
  font-size: 11.5px;
}

.autopsy-details-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 3px;
}

.autopsy-details-head strong {
  color: #f8fafc;
  font-size: 12px;
}

.autopsy-details-head span {
  color: var(--accent);
  font-size: 10.5px;
  font-weight: 600;
}

.autopsy-detail-row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding-top: 4px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.autopsy-detail-row span {
  color: var(--text-secondary);
}

.autopsy-detail-row strong {
  color: var(--text-primary);
  text-align: right;
  font-weight: 600;
}

.svg-modal-card {
  max-width: 1060px;
}

.svg-modal-sub {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 2px;
}

.autopsy-svg-modal-host {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(56, 189, 248, 0.28);
  margin-bottom: 12px;
}

/* Light/Performance Mode (adapted from Dynamic Kinematrix __perfMode) */
body.perf-mode-active .sidebar,
body.perf-mode-active .hero-overlay,
body.perf-mode-active .camera-bar,
body.perf-mode-active .controls-dock,
body.perf-mode-active .autopsy-panel,
body.perf-mode-active .modal-backdrop {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}

body.perf-mode-active .sidebar {
  background: rgba(11, 14, 21, 0.96);
}

body.perf-mode-active .controls-dock,
body.perf-mode-active .camera-bar,
body.perf-mode-active .autopsy-panel {
  background: rgba(10, 13, 20, 0.96);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.72);
}

body.perf-mode-active .hero-overlay {
  background: rgba(10, 14, 22, 0.92);
}
"""


REALISM_AND_TEXTURES_JS = r"""
// =========================================================================
// DYNAMIC KINEMATRIX REALISM SHADER ENGINE & PROCEDURAL TEXTURES
// =========================================================================
window.__dkmSharedUniforms = {
  uDkmLowPerf: { value: 0.0 },
};

window.DkmRealism = (function () {
  const PRESETS = {
    paint:       { texKind: 3.0, microAmp: 0.024, aoStrength: 0.58, rimBoost: 0.28 },
    solid_paint: { texKind: 0.0, microAmp: 0.000, aoStrength: 0.58, rimBoost: 0.26 },
    cnc:         { texKind: 1.0, microAmp: 0.058, aoStrength: 0.62, rimBoost: 1.15 },
    cast:        { texKind: 2.0, microAmp: 0.068, aoStrength: 0.84, rimBoost: 0.72 },
    chrome:      { texKind: 1.0, microAmp: 0.020, aoStrength: 0.42, rimBoost: 1.25 },
    carbon:      { texKind: 2.0, microAmp: 0.030, aoStrength: 0.66, rimBoost: 0.75 },
    rubber:      { texKind: 2.0, microAmp: 0.038, aoStrength: 0.92, rimBoost: 0.45 },
    tile:        { texKind: 2.0, microAmp: 0.044, aoStrength: 0.52, rimBoost: 0.88 },
    trim:        { texKind: 2.0, microAmp: 0.048, aoStrength: 0.80, rimBoost: 0.55 },
  };

  function enhanceMaterial(material, kind = 'cast', overrides = {}) {
    if (!material || material.userData.__dkmEnhanced) return material;
    const cfg = Object.assign({}, PRESETS[kind] || PRESETS.cast, overrides);
    const matUniforms = {
      uDkmLowPerf: window.__dkmSharedUniforms.uDkmLowPerf,
      uDkmTexKind: { value: cfg.texKind },
      uDkmMicroAmp: { value: cfg.microAmp },
      uDkmAoStrength: { value: cfg.aoStrength },
      uDkmRimBoost: { value: cfg.rimBoost },
    };
    material.userData.__dkmEnhanced = true;
    material.userData.__dkmUniforms = matUniforms;
    material.customProgramCacheKey = () => 'dkm-realism-v1';

    const prevCompile = material.onBeforeCompile;
    material.onBeforeCompile = (shader, renderer) => {
      if (prevCompile) prevCompile(shader, renderer);
      shader.uniforms.uDkmLowPerf = matUniforms.uDkmLowPerf;
      shader.uniforms.uDkmTexKind = matUniforms.uDkmTexKind;
      shader.uniforms.uDkmMicroAmp = matUniforms.uDkmMicroAmp;
      shader.uniforms.uDkmAoStrength = matUniforms.uDkmAoStrength;
      shader.uniforms.uDkmRimBoost = matUniforms.uDkmRimBoost;

      shader.vertexShader = shader.vertexShader
        .replace(
          'void main() {',
          'varying vec3 vDkmWorldPos;\nvarying vec3 vDkmWorldNorm;\nvoid main() {'
        )
        .replace(
          '#include <project_vertex>',
          `#include <project_vertex>
          vec4 dkmWp = vec4( transformed, 1.0 );
          vec3 dkmWn = objectNormal;
          #ifdef USE_BATCHING
            dkmWp = batchingMatrix * dkmWp;
          #endif
          #ifdef USE_INSTANCING
            dkmWp = instanceMatrix * dkmWp;
            dkmWn = mat3( instanceMatrix ) * dkmWn;
          #endif
          dkmWp = modelMatrix * dkmWp;
          vDkmWorldPos = dkmWp.xyz;
          vDkmWorldNorm = normalize( mat3( modelMatrix ) * dkmWn );`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          'void main() {',
          `varying vec3 vDkmWorldPos;
          varying vec3 vDkmWorldNorm;
          uniform float uDkmLowPerf;
          uniform float uDkmTexKind;
          uniform float uDkmMicroAmp;
          uniform float uDkmAoStrength;
          uniform float uDkmRimBoost;
          void main() {`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          if ( uDkmLowPerf < 0.5 && uDkmMicroAmp > 0.0001 ) {
            float dkmMicro = 0.0;
            if ( uDkmTexKind > 2.5 ) {
              float dkmFlake = fract(sin(dot(floor(vDkmWorldPos * 320.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
              float dkmSparkle = smoothstep(0.62, 0.98, dkmFlake);
              dkmMicro = (dkmSparkle - 0.16) * uDkmMicroAmp;
            } else if ( uDkmTexKind > 1.5 ) {
              float dkmCast = fract(sin(dot(floor(vDkmWorldPos * 92.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
              dkmMicro = (dkmCast - 0.5) * uDkmMicroAmp;
            } else if ( uDkmTexKind > 0.5 ) {
              float dkmLathe = sin(vDkmWorldPos.x * 115.0 + vDkmWorldPos.z * 28.0) * 0.5 + 0.5;
              dkmMicro = (dkmLathe - 0.5) * uDkmMicroAmp;
            }
            diffuseColor.rgb = clamp(diffuseColor.rgb * (1.0 + dkmMicro), 0.0, 1.0);
          }`
        )
        .replace(
          '#include <aomap_fragment>',
          `#include <aomap_fragment>
          if ( uDkmLowPerf < 0.5 ) {
            vec3 dkmN = normalize( vDkmWorldNorm );
            if ( ! gl_FrontFacing ) dkmN = -dkmN;
            float dkmAo = 1.0;
            if ( uDkmAoStrength > 0.001 ) {
              float vertAo = mix(0.68, 1.0, smoothstep(0.02, 0.72, vDkmWorldPos.y));
              float cavAo = mix(0.76, 1.0, smoothstep(-0.65, 0.45, dkmN.y));
              dkmAo = mix(1.0, vertAo * cavAo, uDkmAoStrength);
              reflectedLight.indirectDiffuse *= dkmAo;
              reflectedLight.directDiffuse *= mix(1.0, dkmAo, 0.62);
              reflectedLight.indirectSpecular *= mix(1.0, dkmAo, 0.50);
            }
            if ( uDkmRimBoost > 0.001 ) {
              vec3 dkmV = normalize( cameraPosition - vDkmWorldPos );
              vec3 dkmR = reflect( -dkmV, dkmN );
              float dkmRough = clamp( roughnessFactor, 0.06, 0.92 );
              float skyRef = smoothstep(0.08 - dkmRough * 0.25, 0.85, dkmR.y) * smoothstep(-0.2, 0.8, 1.0 - abs(dkmR.z));
              float sideStrip = smoothstep(0.32, 0.94, abs(dkmR.x)) * (1.0 - dkmRough * 0.55);
              float floorBounce = smoothstep(0.15, -0.75, dkmR.y) * 0.25;
              vec3 dkmEnvCol = mix(vec3(0.08, 0.10, 0.14), vec3(0.95, 0.97, 1.0), skyRef)
                             + vec3(0.55, 0.68, 0.82) * (sideStrip * 0.26)
                             + vec3(0.30, 0.26, 0.22) * floorBounce;
              float dkmNdotV = clamp(dot(dkmN, dkmV), 0.0, 1.0);
              float dkmFres = pow(clamp(1.0 - dkmNdotV, 1e-4, 1.0), 3.2);
              vec3 dkmF0 = mix(vec3(0.04), diffuseColor.rgb, metalnessFactor);
              vec3 dkmFresTint = dkmF0 + (vec3(1.0) - dkmF0) * dkmFres;
              reflectedLight.indirectSpecular += dkmEnvCol * dkmFresTint * (0.06 + 0.19 * metalnessFactor) * dkmAo * uDkmRimBoost
                                              + vec3(0.76, 0.86, 1.0) * (dkmFres * (0.035 + 0.085 * metalnessFactor) * uDkmRimBoost);
            }
          }`
        );
    };
    return material;
  }

  function setMaterialMode(material, kind, overrides = {}) {
    if (!material) return material;
    if (!material.userData.__dkmEnhanced) {
      return enhanceMaterial(material, kind, overrides);
    }
    const cfg = Object.assign({}, PRESETS[kind] || PRESETS.cast, overrides);
    const u = material.userData.__dkmUniforms;
    if (u) {
      u.uDkmTexKind.value = cfg.texKind;
      u.uDkmMicroAmp.value = cfg.microAmp;
      u.uDkmAoStrength.value = cfg.aoStrength;
      u.uDkmRimBoost.value = cfg.rimBoost;
    }
    return material;
  }

  function setLowPerf(enabled) {
    window.__dkmSharedUniforms.uDkmLowPerf.value = enabled ? 1.0 : 0.0;
  }

  return { enhanceMaterial, setMaterialMode, setLowPerf };
})();

const AutomotiveTextures = (function () {
  function makeCanvas(w, h) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    return [canvas, canvas.getContext('2d')];
  }

  function createCarbonTextures() {
    const [diffCanvas, dctx] = makeCanvas(128, 128);
    const [bumpCanvas, bctx] = makeCanvas(128, 128);

    dctx.fillStyle = '#11141a';
    dctx.fillRect(0, 0, 128, 128);
    bctx.fillStyle = '#404040';
    bctx.fillRect(0, 0, 128, 128);

    const cell = 8;
    for (let y = 0; y < 128; y += cell) {
      for (let x = 0; x < 128; x += cell) {
        const ix = (x / cell) | 0;
        const iy = (y / cell) | 0;
        const phase = (ix + iy) % 4;
        if (phase === 0 || phase === 1) {
          const g = dctx.createLinearGradient(x, y, x + cell, y);
          g.addColorStop(0, '#161922');
          g.addColorStop(0.5, '#2e3545');
          g.addColorStop(1, '#151820');
          dctx.fillStyle = g;
          dctx.fillRect(x, y, cell - 1, cell - 1);
          bctx.fillStyle = '#c8c8c8';
          bctx.fillRect(x, y, cell - 1, cell - 1);
        } else {
          const g = dctx.createLinearGradient(x, y, x, y + cell);
          g.addColorStop(0, '#0f1218');
          g.addColorStop(0.5, '#222733');
          g.addColorStop(1, '#0e1015');
          dctx.fillStyle = g;
          dctx.fillRect(x, y, cell - 1, cell - 1);
          bctx.fillStyle = '#8a8a8a';
          bctx.fillRect(x, y, cell - 1, cell - 1);
        }
      }
    }

    const map = new THREE.CanvasTexture(diffCanvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(6, 6);
    map.colorSpace = THREE.SRGBColorSpace;

    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(6, 6);
    return { map, bumpMap };
  }

  function createTireTreadBump() {
    const [canvas, ctx] = makeCanvas(256, 256);
    ctx.fillStyle = '#787878';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#141414';
    for (const x of [52, 102, 154, 204]) {
      ctx.fillRect(x - 5, 0, 10, 256);
    }
    ctx.strokeStyle = '#1b1b1b';
    ctx.lineWidth = 6;
    for (let y = -32; y < 288; y += 22) {
      ctx.beginPath();
      ctx.moveTo(0, y + 18);
      ctx.lineTo(128, y);
      ctx.lineTo(256, y + 18);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 7);
    return tex;
  }

  function createBrakeRotorTextures() {
    const [diffCanvas, dctx] = makeCanvas(512, 512);
    const [bumpCanvas, bctx] = makeCanvas(512, 512);
    const cx = 256;
    const cy = 256;

    const radGrad = dctx.createRadialGradient(cx, cy, 70, cx, cy, 248);
    radGrad.addColorStop(0, '#2a2e36');
    radGrad.addColorStop(0.32, '#3a404a');
    radGrad.addColorStop(0.35, '#a7b0bd');
    radGrad.addColorStop(0.65, '#cfd6df');
    radGrad.addColorStop(0.95, '#959eab');
    radGrad.addColorStop(1, '#3b414b');
    dctx.fillStyle = radGrad;
    dctx.fillRect(0, 0, 512, 512);

    bctx.fillStyle = '#b0b0b0';
    bctx.fillRect(0, 0, 512, 512);

    for (let r = 92; r < 244; r += 4) {
      dctx.strokeStyle = r % 8 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.13)';
      dctx.lineWidth = 1.2;
      dctx.beginPath();
      dctx.arc(cx, cy, r, 0, Math.PI * 2);
      dctx.stroke();
    }

    for (let i = 0; i < 18; i++) {
      const a = (i * Math.PI * 2) / 18;
      dctx.strokeStyle = 'rgba(20,24,30,0.78)';
      dctx.lineWidth = 3.5;
      dctx.beginPath();
      dctx.moveTo(cx + Math.cos(a) * 115, cy + Math.sin(a) * 115);
      dctx.lineTo(cx + Math.cos(a + 0.16) * 234, cy + Math.sin(a + 0.16) * 234);
      dctx.stroke();

      bctx.strokeStyle = '#181818';
      bctx.lineWidth = 4;
      bctx.beginPath();
      bctx.moveTo(cx + Math.cos(a) * 115, cy + Math.sin(a) * 115);
      bctx.lineTo(cx + Math.cos(a + 0.16) * 234, cy + Math.sin(a + 0.16) * 234);
      bctx.stroke();

      for (let h = 0; h < 3; h++) {
        const hr = 126 + h * 36;
        const ha = a + 0.24 + h * 0.055;
        const hx = cx + Math.cos(ha) * hr;
        const hy = cy + Math.sin(ha) * hr;
        dctx.fillStyle = '#161920';
        dctx.beginPath();
        dctx.arc(hx, hy, 4.2, 0, Math.PI * 2);
        dctx.fill();
        bctx.fillStyle = '#080808';
        bctx.beginPath();
        bctx.arc(hx, hy, 4.5, 0, Math.PI * 2);
        bctx.fill();
      }
    }

    const map = new THREE.CanvasTexture(diffCanvas);
    map.colorSpace = THREE.SRGBColorSpace;
    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    return { map, bumpMap };
  }

  function createHoneycombGrilleTexture() {
    const [diffCanvas, dctx] = makeCanvas(128, 128);
    const [bumpCanvas, bctx] = makeCanvas(128, 128);
    dctx.fillStyle = '#07090d';
    dctx.fillRect(0, 0, 128, 128);
    bctx.fillStyle = '#181818';
    bctx.fillRect(0, 0, 128, 128);

    const r = 10;
    const dx = r * 1.5;
    const dy = r * Math.sqrt(3);
    const drawHex = (ctx, x, y, radius) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = x + Math.cos(a) * radius;
        const py = y + Math.sin(a) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    };

    dctx.strokeStyle = '#242934';
    dctx.lineWidth = 2.6;
    bctx.strokeStyle = '#d4d4d4';
    bctx.lineWidth = 2.8;

    for (let col = -1; col < 10; col++) {
      for (let row = -1; row < 10; row++) {
        const cx = col * dx;
        const cy = row * dy + (col % 2 === 0 ? 0 : dy / 2);
        drawHex(dctx, cx, cy, r * 0.92);
        drawHex(bctx, cx, cy, r * 0.92);
      }
    }

    const map = new THREE.CanvasTexture(diffCanvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(5, 2.2);
    map.colorSpace = THREE.SRGBColorSpace;
    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(5, 2.2);
    return { map, bumpMap };
  }

  function createLicensePlateTexture() {
    const [canvas, ctx] = makeCanvas(512, 128);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, 504, 120);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(8, 8, 56, 112);
    ctx.fillStyle = '#facc15';
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      ctx.beginPath();
      ctx.arc(36 + Math.cos(a) * 15, 42 + Math.sin(a) * 15, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('P', 36, 98);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 54px Consolas, Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AUTO-3D', 284, 68);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createDashboardClusterTexture() {
    const [canvas, ctx] = makeCanvas(512, 192);
    ctx.fillStyle = '#050811';
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 512; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 192);
      ctx.stroke();
    }
    const drawDial = (cx, cy, r, valText, unit, accent, pct) => {
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 2.22);
      ctx.stroke();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * (0.78 + pct * 1.44));
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 28px Consolas, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(valText, cx, cy + 6);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '12px Segoe UI, sans-serif';
      ctx.fillText(unit, cx, cy + 25);
    };
    drawDial(110, 102, 66, '8.5', 'x1000 RPM', '#ef4444', 0.74);
    drawDial(402, 102, 66, '312', 'KM/H', '#38bdf8', 0.82);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 14px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TRACK MODE', 256, 44);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '900 48px Consolas, sans-serif';
    ctx.fillText('4', 256, 105);
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 13px Consolas, sans-serif';
    ctx.fillText('OIL 98°C  •  1.4 BAR', 256, 148);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createLeatherTexture() {
    const [canvas, ctx] = makeCanvas(128, 128);
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 1400; i++) {
      const v = 105 + Math.floor(Math.random() * 50);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
    }
    ctx.strokeStyle = '#323232';
    ctx.lineWidth = 1.3;
    for (let i = -128; i < 256; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 128, 128);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i + 128, 0);
      ctx.lineTo(i, 128);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  }

  function createEngineBlockTexture() {
    const [canvas, ctx] = makeCanvas(128, 128);
    ctx.fillStyle = '#8a929e';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 1800; i++) {
      const v = 110 + Math.floor(Math.random() * 45);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
      ctx.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
    }
    ctx.fillStyle = 'rgba(30,34,42,0.35)';
    for (let y = 8; y < 128; y += 16) {
      ctx.fillRect(0, y, 128, 4);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    return tex;
  }

  function createRadiatorFinTexture() {
    const [canvas, ctx] = makeCanvas(128, 128);
    ctx.fillStyle = '#202630';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#8e99a8';
    for (let y = 0; y < 128; y += 4) {
      ctx.fillRect(0, y, 128, 1.5);
    }
    ctx.fillStyle = 'rgba(200,212,228,0.45)';
    for (let x = 0; x < 128; x += 16) {
      ctx.fillRect(x, 0, 2, 128);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 2);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  let cachedTextures = null;
  function getAutomotiveTextures() {
    if (cachedTextures) return cachedTextures;
    const carbon = createCarbonTextures();
    const tireBump = createTireTreadBump();
    const rotor = createBrakeRotorTextures();
    const grille = createHoneycombGrilleTexture();
    const plate = createLicensePlateTexture();
    const cluster = createDashboardClusterTexture();
    const leatherBump = createLeatherTexture();
    const engineBump = createEngineBlockTexture();
    const radiator = createRadiatorFinTexture();
    cachedTextures = {
      carbonMap: carbon.map,
      carbonBump: carbon.bumpMap,
      tireBump,
      rotorMap: rotor.map,
      rotorBump: rotor.bumpMap,
      grilleMap: grille.map,
      grilleBump: grille.bumpMap,
      plateMap: plate,
      clusterMap: cluster,
      leatherBump,
      engineBump,
      radiatorMap: radiator,
    };
    return cachedTextures;
  }

  return { getAutomotiveTextures };
})();
const getAutomotiveTextures = AutomotiveTextures.getAutomotiveTextures;
"""


STUDIO_AND_GARAGE_JS = r"""
// =========================================================================
// AUTOMOTIVE SOFTBOX STUDIO & FULL DKM WORKSHOP GARAGE BAY (WINDOW.__studioBg)
// =========================================================================
const STUDIO_THEMES = {
  dark_studio: {
    label: 'Estúdio Obsidian',
    bgColor: 0x070a10,
    fogColor: 0x070a10,
    floorColor: 0x10141e,
    floorRoughness: 0.24,
    floorMetalness: 0.62,
    ringColor: 0x38bdf8,
    keyColor: 0xffffff,
    keyIntensity: 2.45,
    fillColor: 0x7aa2f7,
    fillIntensity: 1.05,
    rimColor: 0xf97316,
    rimIntensity: 1.15,
    envIntensity: 1.22,
    neonVisible: false,
  },
  cyber_neon: {
    label: 'Garagem Neon',
    bgColor: 0x060510,
    fogColor: 0x060510,
    floorColor: 0x0d0b1a,
    floorRoughness: 0.15,
    floorMetalness: 0.80,
    ringColor: 0xec4899,
    keyColor: 0xe0f2fe,
    keyIntensity: 1.75,
    fillColor: 0x22d3ee,
    fillIntensity: 1.85,
    rimColor: 0xe879f9,
    rimIntensity: 2.15,
    envIntensity: 1.12,
    neonVisible: true,
  },
  white_cyclo: {
    label: 'Ciclorama Branco',
    bgColor: 0xe5e9f0,
    fogColor: 0xe5e9f0,
    floorColor: 0xd8dee9,
    floorRoughness: 0.40,
    floorMetalness: 0.14,
    ringColor: 0x334155,
    keyColor: 0xffffff,
    keyIntensity: 2.60,
    fillColor: 0xdbeafe,
    fillIntensity: 1.40,
    rimColor: 0xffffff,
    rimIntensity: 1.10,
    envIntensity: 1.26,
    neonVisible: false,
  },
  sunset_drive: {
    label: 'Pôr do Sol',
    bgColor: 0x1a1018,
    fogColor: 0x1a1018,
    floorColor: 0x20151e,
    floorRoughness: 0.30,
    floorMetalness: 0.50,
    ringColor: 0xf59e0b,
    keyColor: 0xffb36b,
    keyIntensity: 2.75,
    fillColor: 0x818cf8,
    fillIntensity: 1.15,
    rimColor: 0xfb7185,
    rimIntensity: 1.70,
    envIntensity: 1.12,
    neonVisible: false,
  },
};

function buildAutomotiveSoftboxEnv(renderer) {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();

  // Gentle diffused automotive studio softbox fill (broad gradients prevent harsh tinfoil highlights)
  const stripWhite = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.65, 1.72, 1.85) });
  const stripCool = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.85, 1.05, 1.32) });
  const stripWarm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.05, 0.85, 0.68) });

  const overheadMain = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 15.0), stripWhite);
  overheadMain.rotation.x = Math.PI / 2;
  overheadMain.position.set(0, 7.6, 0);
  envScene.add(overheadMain);

  for (const sx of [-1, 1]) {
    const shoulder = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 14.0), stripCool);
    shoulder.position.set(sx * 6.8, 3.2, 0);
    shoulder.rotation.y = -sx * Math.PI / 2;
    shoulder.rotation.x = sx * 0.25;
    envScene.add(shoulder);
  }

  const rearRimStrip = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 1.8), stripWarm);
  rearRimStrip.position.set(0, 2.8, -7.2);
  envScene.add(rearRimStrip);

  const envTarget = pmremGenerator.fromScene(envScene, 0.055);
  envScene.dispose();
  pmremGenerator.dispose();
  return envTarget;
}

window.__perfMode = (function () {
  let enabled = false;
  try {
    enabled = localStorage.getItem('auto3d_perf_v2') === '1';
  } catch (_) {}

  let onChangeCb = null;

  function syncUI() {
    if (document.body) {
      document.body.classList.toggle('perf-mode-active', enabled);
    }
    const btn = document.getElementById('togglePerfModeBtn');
    if (btn) {
      btn.classList.toggle('active', enabled);
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    }
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    try {
      localStorage.setItem('auto3d_perf_v2', enabled ? '1' : '0');
    } catch (_) {}
    DkmRealism.setLowPerf(enabled);
    syncUI();
    if (typeof onChangeCb === 'function') onChangeCb(enabled);
  }

  function setHandler(cb) {
    onChangeCb = cb;
  }

  syncUI();
  DkmRealism.setLowPerf(enabled);

  return {
    isEnabled() { return enabled; },
    setEnabled,
    toggle() { setEnabled(!enabled); },
    syncUI,
    setHandler,
  };
})();

window.__studioBg = (function () {
  let enabled = true;
  try {
    const saved = localStorage.getItem('auto3d_oficina_v2');
    if (saved !== null) enabled = saved === '1';
  } catch (_) {}

  let onChangeCb = null;

  function syncUI() {
    if (document.body) {
      document.body.classList.toggle('studio-bg-active', enabled);
    }
    const btn = document.getElementById('toggleGarageBtn');
    if (btn) {
      btn.classList.toggle('active', enabled);
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    }
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    try {
      localStorage.setItem('auto3d_oficina_v2', enabled ? '1' : '0');
    } catch (_) {}
    syncUI();
    if (typeof onChangeCb === 'function') onChangeCb(enabled);
  }

  function setHandler(cb) {
    onChangeCb = cb;
  }

  syncUI();

  return {
    isEnabled() { return enabled; },
    setEnabled,
    toggle() { setEnabled(!enabled); },
    syncUI,
    setHandler,
  };
})();

function createStudioEnvironment(renderer, scene) {
  const envTarget = buildAutomotiveSoftboxEnv(renderer);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = STUDIO_THEMES.dark_studio.envIntensity;

  scene.background = new THREE.Color(STUDIO_THEMES.dark_studio.bgColor);
  scene.fog = new THREE.FogExp2(STUDIO_THEMES.dark_studio.fogColor, 0.015);

  // Lights
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1b2333, 0.68);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, STUDIO_THEMES.dark_studio.keyIntensity);
  keyLight.position.set(5.2, 8.2, 5.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 26;
  keyLight.shadow.camera.left = -4.8;
  keyLight.shadow.camera.right = 4.8;
  keyLight.shadow.camera.top = 4.8;
  keyLight.shadow.camera.bottom = -4.8;
  keyLight.shadow.bias = -0.00045;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x7aa2f7, STUDIO_THEMES.dark_studio.fillIntensity);
  fillLight.position.set(-6.5, 4.2, -3.5);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xf97316, STUDIO_THEMES.dark_studio.rimIntensity);
  rimLight.position.set(0.5, 3.8, -7.5);
  scene.add(rimLight);

  const underBounce = new THREE.DirectionalLight(0x94a3b8, 0.58);
  underBounce.position.set(2.5, -2.5, 1.5);
  scene.add(underBounce);

  // Open studio overhead softbox strip (used when Oficina 3D is toggled OFF)
  const softboxMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  const softboxGroup = new THREE.Group();
  const mainStrip = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 1.3), softboxMat);
  mainStrip.rotation.x = Math.PI / 2;
  mainStrip.position.set(0, 4.9, 0);
  softboxGroup.add(mainStrip);

  const sideStripL = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 0.25), softboxMat);
  sideStripL.rotation.x = Math.PI / 2;
  sideStripL.rotation.z = Math.PI / 2;
  sideStripL.position.set(-3.2, 4.2, 0);
  softboxGroup.add(sideStripL);

  const sideStripR = sideStripL.clone();
  sideStripR.position.x = 3.2;
  softboxGroup.add(sideStripR);
  scene.add(softboxGroup);

  // Neon light bars for cyber_neon theme
  const neonGroup = new THREE.Group();
  const cyanMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const pinkMat = new THREE.MeshBasicMaterial({ color: 0xec4899 });
  for (let i = 0; i < 4; i++) {
    const zPos = -4.2 + i * 2.8;
    const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.2, 12), i % 2 === 0 ? cyanMat : pinkMat);
    postL.position.set(-4.6, 1.6, zPos);
    neonGroup.add(postL);

    const postR = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.2, 12), i % 2 === 0 ? pinkMat : cyanMat);
    postR.position.set(4.6, 1.6, zPos);
    neonGroup.add(postR);
  }
  neonGroup.visible = false;
  scene.add(neonGroup);

  // Base Showroom Floor
  const floorMat = DkmRealism.enhanceMaterial(
    new THREE.MeshStandardMaterial({
      color: STUDIO_THEMES.dark_studio.floorColor,
      roughness: STUDIO_THEMES.dark_studio.floorRoughness,
      metalness: STUDIO_THEMES.dark_studio.floorMetalness,
    }),
    'tile',
    { aoStrength: 0.25 }
  );
  const floor = new THREE.Mesh(new THREE.CircleGeometry(32, 72), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Dark floor tile seam grid
  const gridGroup = new THREE.Group();
  const seamMat = new THREE.MeshBasicMaterial({
    color: 0x05070c,
    transparent: true,
    opacity: 0.58,
  });
  for (let g = -12; g <= 12; g += 2.4) {
    const lineZ = new THREE.Mesh(new THREE.PlaneGeometry(0.024, 24), seamMat);
    lineZ.rotation.x = -Math.PI / 2;
    lineZ.position.set(g, 0.001, 0);
    gridGroup.add(lineZ);
    const lineX = new THREE.Mesh(new THREE.PlaneGeometry(24, 0.024), seamMat);
    lineX.rotation.x = -Math.PI / 2;
    lineX.position.set(0, 0.001, g);
    gridGroup.add(lineX);
  }
  scene.add(gridGroup);

  // Turntable platform (flush top at y = 0.000 so car tires always sit flush)
  const turntableGroup = new THREE.Group();
  const discGeo = new THREE.CylinderGeometry(3.25, 3.40, 0.046, 72);
  const discMat = DkmRealism.enhanceMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x111621,
      roughness: 0.20,
      metalness: 0.78,
    }),
    'tile'
  );
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.position.y = -0.024;
  disc.receiveShadow = true;
  turntableGroup.add(disc);

  const bezelMat = DkmRealism.enhanceMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x526075,
      roughness: 0.24,
      metalness: 0.90,
    }),
    'cnc'
  );
  const bezelRing = new THREE.Mesh(new THREE.TorusGeometry(3.30, 0.022, 10, 84), bezelMat);
  bezelRing.rotation.x = Math.PI / 2;
  bezelRing.position.y = -0.006;
  turntableGroup.add(bezelRing);

  const ringMat = new THREE.MeshBasicMaterial({
    color: STUDIO_THEMES.dark_studio.ringColor,
    transparent: true,
    opacity: 0.72,
  });
  const outerRing = new THREE.Mesh(new THREE.RingGeometry(3.22, 3.26, 96), ringMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.002;
  turntableGroup.add(outerRing);

  const innerRing = new THREE.Mesh(new THREE.RingGeometry(2.68, 2.695, 96), ringMat);
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.002;
  turntableGroup.add(innerRing);

  const tickGeo = new THREE.PlaneGeometry(0.018, 0.11);
  for (let deg = 0; deg < 360; deg += 15) {
    const rad = (deg * Math.PI) / 180;
    const tick = new THREE.Mesh(tickGeo, ringMat);
    tick.rotation.x = -Math.PI / 2;
    tick.rotation.z = -rad;
    tick.position.set(Math.sin(rad) * 3.12, 0.003, Math.cos(rad) * 3.12);
    turntableGroup.add(tick);
  }
  scene.add(turntableGroup);

  // =========================================================================
  // ENCLOSED DKM 3D WORKSHOP GARAGE BAY (with smart per-wall camera culling)
  // =========================================================================
  const garageGroup = new THREE.Group();
  garageGroup.name = 'dkm-garage-bay';
  scene.add(garageGroup);

  const clipNodes = [];
  const wallAccentMat = new THREE.MeshBasicMaterial({ color: 0x99d9ff });
  const ledCeilMat = new THREE.MeshBasicMaterial({ color: 0xf8fbff });
  const ledCyanMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const ledAmberMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const ledGreenMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });

  function makeDkmMat(hex, roughness, metalness, kind = 'cast') {
    return DkmRealism.enhanceMaterial(
      new THREE.MeshStandardMaterial({ color: hex, roughness, metalness }),
      kind,
      { aoStrength: 0.45 }
    );
  }

  const G_MATS = {
    grout:      makeDkmMat(0x0b0d13, 0.90, 0.10, 'trim'),
    tileA:      makeDkmMat(0x161922, 0.24, 0.62, 'tile'),
    tileB:      makeDkmMat(0x1d212c, 0.22, 0.66, 'tile'),
    tileC:      makeDkmMat(0x191c26, 0.26, 0.60, 'tile'),
    steelDark:  makeDkmMat(0x1c2029, 0.36, 0.72, 'cast'),
    steel:      makeDkmMat(0x2e3442, 0.30, 0.80, 'cast'),
    steelBrush: makeDkmMat(0x748091, 0.20, 0.92, 'cnc'),
    chrome:     makeDkmMat(0xcbd5e1, 0.10, 0.96, 'chrome'),
    red:        makeDkmMat(0xa81d22, 0.28, 0.48, 'paint'),
    redDrawer:  makeDkmMat(0x88181c, 0.32, 0.44, 'paint'),
    blue:       makeDkmMat(0x1e4e79, 0.36, 0.45, 'paint'),
    tealCyl:    makeDkmMat(0x1d5b66, 0.34, 0.52, 'paint'),
    brass:      makeDkmMat(0xc99c42, 0.22, 0.90, 'cnc'),
    rubber:     makeDkmMat(0x12151c, 0.86, 0.06, 'rubber'),
    bronzeRim:  makeDkmMat(0x635742, 0.24, 0.85, 'cnc'),
    yellowRamp: makeDkmMat(0xd49a24, 0.50, 0.22, 'trim'),
    doorBlack:  makeDkmMat(0x12151d, 0.30, 0.56, 'tile'),
    doorRib:    makeDkmMat(0x0c0e14, 0.48, 0.36, 'trim'),
    doorGlass:  DkmRealism.enhanceMaterial(
      new THREE.MeshPhysicalMaterial({
        color: 0x162436,
        roughness: 0.06,
        metalness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
      }),
      'tile'
    ),
    screenDark: new THREE.MeshBasicMaterial({ color: 0x0b1a28 }),
  };

  function disposeGroupChildren(grp) {
    const geomSet = new Set();
    grp.traverse((ch) => {
      if (ch.geometry) geomSet.add(ch.geometry);
    });
    while (grp.children.length > 0) {
      grp.remove(grp.children[0]);
    }
    geomSet.forEach((g) => g.dispose());
  }

  function rebuildGarageBay() {
    disposeGroupChildren(garageGroup);
    clipNodes.length = 0;
    if (!window.__studioBg.isEnabled()) {
      garageGroup.visible = false;
      return;
    }
    garageGroup.visible = true;

    const lowPerf = window.__perfMode.isEnabled();
    const halfX = 8.4;
    const halfZ = 9.4;
    const floorY = 0.0;
    const ceilY = 5.2;
    const wallH = ceilY - floorY;
    const wallMidY = (floorY + ceilY) * 0.5;

    const geoCache = new Map();
    const addBox = (parent, x, y, z, w, h, d, mat, ry = 0, rx = 0, rz = 0, beveled = false) => {
      const cacheKey = `${beveled ? 'B' : 'S'}_${w.toFixed(4)}_${h.toFixed(4)}_${d.toFixed(4)}`;
      let geo = geoCache.get(cacheKey);
      if (!geo) {
        geo = beveled
          ? createBevelBoxGeo(w, h, d, Math.min(w, h, d) * 0.08)
          : new THREE.BoxGeometry(w, h, d);
        geoCache.set(cacheKey, geo);
      }
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      if (rx || ry || rz) mesh.rotation.set(rx, ry, rz);
      mesh.castShadow = !beveled;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    const addCyl = (parent, x, y, z, rTop, rBot, h, mat, rx = 0, ry = 0, rz = 0, segs = 18) => {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, segs), mat);
      mesh.position.set(x, y, z);
      if (rx || ry || rz) mesh.rotation.set(rx, ry, rz);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    const makeClipBucket = (clipSide, clipLim) => {
      const grp = new THREE.Group();
      grp.userData.clipSide = clipSide;
      grp.userData.clipLim = clipLim;
      garageGroup.add(grp);
      clipNodes.push(grp);
      return grp;
    };

    const gFloor = new THREE.Group();
    garageGroup.add(gFloor);
    const gPosZ = makeClipBucket('posZ', halfZ - 1.35);
    const gNegZ = makeClipBucket('negZ', -(halfZ - 1.35));
    const gPosX = makeClipBucket('posX', halfX - 1.35);
    const gNegX = makeClipBucket('negX', -(halfX - 1.35));
    const gCeil = makeClipBucket('ceil', ceilY - 0.95);

    // 1. Display / Dyno Floor Rails & Perimeter Recessed Bezel around turntable (flush at y=0)
    for (const sx of [-1, 1]) {
      addBox(gFloor, sx * 1.46, 0.008, 0, 0.14, 0.014, 4.9, G_MATS.steelBrush, 0, 0, 0, true);
      addBox(gFloor, sx * 2.55, 0.010, 0, 0.036, 0.012, 4.4, wallAccentMat);
    }
    if (!lowPerf) {
      for (let bx = -1.1; bx <= 1.11; bx += 0.55) {
        addBox(gFloor, bx, 0.003, 0, 0.045, 0.005, 4.2, G_MATS.steel);
      }
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          addBox(gFloor, sx * 2.65, 0.045, sz * 2.45, 0.14, 0.09, 0.14, G_MATS.steel, 0, 0, 0, true);
          addBox(gFloor, sx * 2.42, 0.012, sz * 2.45, 0.34, 0.016, 0.035, wallAccentMat);
        }
      }
    }

    const tileCols = [G_MATS.tileA, G_MATS.tileB, G_MATS.tileC];
    const rows = 5;
    const tileH = (wallH - 0.62) / rows;

    // 2. Side Walls (-Z Back Wall and +Z Front Wall) with Black Gloss Ceramic Tiles
    const zCols = 11;
    const zTileW = (halfX * 2.0 - 0.36) / zCols;
    for (const side of [-1, 1]) {
      const bucket = side > 0 ? gPosZ : gNegZ;
      const wallZ = side * (halfZ + 0.09);
      addBox(bucket, 0, wallMidY, wallZ, halfX * 2.04, wallH + 0.3, 0.14, G_MATS.grout);
      addBox(bucket, 0, floorY + 0.14, side * (halfZ - 0.02), halfX * 2.02, 0.28, 0.10, G_MATS.steelDark, 0, 0, 0, !lowPerf);
      addBox(bucket, 0, ceilY - 0.16, side * (halfZ - 0.02), halfX * 2.02, 0.14, 0.12, G_MATS.steel, 0, 0, 0, !lowPerf);
      addBox(bucket, 0, floorY + 2.42, side * (halfZ - 0.06), halfX * 1.94, 0.034, 0.03, wallAccentMat);

      if (!lowPerf) {
        for (let r = 0; r < rows; r++) {
          const ty = floorY + 0.34 + (r + 0.5) * tileH;
          for (let c = 0; c < zCols; c++) {
            const tx = -halfX + 0.18 + (c + 0.5) * zTileW;
            const colMat = tileCols[(c + r * 2) % tileCols.length];
            addBox(bucket, tx, ty, side * (halfZ - 0.015), zTileW * 0.945, tileH * 0.935, 0.06, colMat, 0, 0, 0, true);
          }
        }
      } else {
        addBox(bucket, 0, wallMidY, side * (halfZ - 0.02), halfX * 1.96, wallH - 0.62, 0.04, G_MATS.tileA);
      }
    }

    // 3. End Wall (-X: Industrial Breaker Panel + Extraction Duct + Ceramic Tiles)
    const xCols = 11;
    const xTileZ = (halfZ * 2.0 - 0.36) / xCols;
    {
      addBox(gNegX, -halfX - 0.09, wallMidY, 0, 0.14, wallH + 0.3, halfZ * 2.04, G_MATS.grout);
      addBox(gNegX, -halfX + 0.02, floorY + 0.14, 0, 0.10, 0.28, halfZ * 2.02, G_MATS.steelDark, 0, 0, 0, !lowPerf);
      addBox(gNegX, -halfX + 0.02, ceilY - 0.16, 0, 0.12, 0.14, halfZ * 2.02, G_MATS.steel, 0, 0, 0, !lowPerf);
      addBox(gNegX, -halfX + 0.06, floorY + 2.42, 0, 0.03, 0.034, halfZ * 1.94, wallAccentMat);

      if (!lowPerf) {
        for (let r = 0; r < rows; r++) {
          const ty = floorY + 0.34 + (r + 0.5) * tileH;
          for (let c = 0; c < xCols; c++) {
            const tz = -halfZ + 0.18 + (c + 0.5) * xTileZ;
            const colMat = tileCols[(c + r * 2) % tileCols.length];
            addBox(gNegX, -halfX + 0.015, ty, tz, 0.06, tileH * 0.935, xTileZ * 0.945, colMat, 0, 0, 0, true);
          }
        }
      } else {
        addBox(gNegX, -halfX + 0.02, wallMidY, 0, 0.04, wallH - 0.62, halfZ * 1.96, G_MATS.tileA);
      }

      // Breaker panel & HVAC exhaust duct on -X wall
      addBox(gNegX, -halfX + 0.18, floorY + 1.85, -3.5, 0.24, 1.15, 0.88, G_MATS.steel, 0, 0, 0, true);
      addBox(gNegX, -halfX + 0.31, floorY + 2.22, -3.72, 0.02, 0.045, 0.14, ledAmberMat);
      addCyl(gNegX, -halfX + 0.24, wallMidY + 0.15, 3.6, 0.18, 0.18, wallH - 0.5, G_MATS.steelBrush);
      addBox(gNegX, -halfX + 0.24, floorY + 1.10, 3.6, 0.34, 0.42, 0.44, G_MATS.steelDark, 0, 0, 0, true);
    }

    // 4. End Wall (+X: Paneled Black Sectional Garage Door + Smoked Windows + Motor Rails)
    {
      const doorHalfW = 3.25;
      const doorH = 3.95;
      const doorTopY = floorY + doorH;
      addBox(gPosX, halfX + 0.09, wallMidY, 0, 0.14, wallH + 0.3, halfZ * 2.04, G_MATS.grout);
      addBox(gPosX, halfX - 0.02, ceilY - 0.16, 0, 0.12, 0.14, halfZ * 2.02, G_MATS.steel, 0, 0, 0, !lowPerf);

      for (const side of [-1, 1]) {
        const flankW = halfZ - doorHalfW - 0.12;
        const flankMidZ = side * (doorHalfW + 0.12 + flankW * 0.5);
        addBox(gPosX, halfX - 0.02, floorY + 0.14, flankMidZ, 0.10, 0.28, flankW, G_MATS.steelDark, 0, 0, 0, !lowPerf);
        addBox(gPosX, halfX - 0.06, floorY + 2.42, flankMidZ, 0.03, 0.034, flankW * 0.94, wallAccentMat);
      }

      if (!lowPerf) {
        for (let r = 0; r < rows; r++) {
          const ty = floorY + 0.34 + (r + 0.5) * tileH;
          for (let c = 0; c < xCols; c++) {
            const tz = -halfZ + 0.18 + (c + 0.5) * xTileZ;
            const inDoorSpan = Math.abs(tz) < (doorHalfW + 0.08) && (ty - tileH * 0.45) < (doorTopY + 0.10);
            if (inDoorSpan) continue;
            const colMat = tileCols[(c + r * 2) % tileCols.length];
            addBox(gPosX, halfX - 0.015, ty, tz, 0.06, tileH * 0.935, xTileZ * 0.945, colMat, 0, 0, 0, true);
          }
        }
      }

      // Garage door steel jamb frame
      for (const side of [-1, 1]) {
        addBox(gPosX, halfX - 0.07, floorY + doorH * 0.5, side * (doorHalfW + 0.08), 0.16, doorH + 0.12, 0.18, G_MATS.steelDark, 0, 0, 0, true);
        addBox(gPosX, halfX - 0.14, floorY + doorH * 0.5, side * (doorHalfW - 0.03), 0.06, doorH, 0.06, G_MATS.steelBrush);
      }
      addBox(gPosX, halfX - 0.07, doorTopY + 0.09, 0, 0.18, 0.18, doorHalfW * 2.0 + 0.34, G_MATS.steelDark, 0, 0, 0, true);

      // 5 sectional black door panels + 4 smoked upper windows
      const nSections = 5;
      const secH = (doorH - 0.06) / nSections;
      const doorW = doorHalfW * 2.0 - 0.04;
      const doorX = halfX - 0.04;

      addBox(gPosX, doorX - 0.02, floorY + 0.02, 0, 0.07, 0.04, doorW, G_MATS.rubber);
      for (let si = 0; si < nSections; si++) {
        const sy = floorY + 0.04 + (si + 0.5) * secH;
        addBox(gPosX, doorX, sy, 0, 0.075, secH * 0.94, doorW, G_MATS.doorBlack, 0, 0, 0, !lowPerf);
        addBox(gPosX, doorX - 0.042, sy, 0, 0.018, 0.028, doorW * 0.98, G_MATS.doorRib);
        addBox(gPosX, doorX - 0.044, sy + secH * 0.47, 0, 0.02, 0.016, doorW, G_MATS.steelDark);

        if (si === 3) {
          for (const wz of [-2.15, -0.72, 0.72, 2.15]) {
            addBox(gPosX, doorX - 0.038, sy, wz, 0.032, secH * 0.52, 1.06, G_MATS.steelDark, 0, 0, 0, true);
            addBox(gPosX, doorX - 0.048, sy, wz, 0.020, secH * 0.39, 0.94, G_MATS.doorGlass);
          }
        }
      }
      addBox(gPosX, doorX - 0.065, floorY + 0.92, 0, 0.045, 0.045, 0.44, G_MATS.steelBrush, 0, 0, 0, true);

      // Torsion spring shaft + ceiling tracks + motorized opener
      const shaftY = doorTopY + 0.26;
      addCyl(gPosX, halfX - 0.16, shaftY, 0, 0.032, 0.032, doorW + 0.45, G_MATS.steelBrush, Math.PI * 0.5, 0, 0);
      for (const dz of [-doorHalfW + 0.04, doorHalfW - 0.04]) {
        addCyl(gPosX, halfX - 0.16, shaftY, dz, 0.085, 0.085, 0.10, G_MATS.steel, Math.PI * 0.5, 0, 0);
        addBox(gCeil, halfX - 1.55, doorTopY + 0.06, dz, 2.85, 0.055, 0.055, G_MATS.steel);
      }
      addBox(gCeil, halfX - 1.65, doorTopY + 0.24, 0, 3.15, 0.05, 0.08, G_MATS.steelDark);
      addBox(gCeil, halfX - 3.25, doorTopY + 0.22, 0, 0.44, 0.18, 0.28, G_MATS.steelDark, 0, 0, 0, true);

      // Wall opener switch + green LED
      addBox(gPosX, halfX - 0.10, floorY + 1.48, doorHalfW + 0.48, 0.10, 0.28, 0.18, G_MATS.steel, 0, 0, 0, true);
      addBox(gPosX, halfX - 0.155, floorY + 1.54, doorHalfW + 0.48, 0.018, 0.035, 0.045, ledGreenMat);
    }

    // Corner Structural Pillars
    for (const sx of [-1, 1]) {
      const cxCorner = sx * (halfX - 0.14);
      const cBucket = sx > 0 ? gPosX : gNegX;
      for (const sz of [-1, 1]) {
        addBox(cBucket, cxCorner, wallMidY, sz * (halfZ - 0.14), 0.26, wallH, 0.26, G_MATS.steelDark);
      }
    }

    // 5. Ceiling Steel I-Beams + Columns + Overhead Continuous LED Tubes
    const addIBeamX = (parent, x0, x1, y, z, h, w) => {
      const len = Math.abs(x1 - x0);
      const mx = (x0 + x1) * 0.5;
      addBox(parent, mx, y + h * 0.42, z, len, h * 0.16, w, G_MATS.steel);
      addBox(parent, mx, y, z, len, h * 0.68, w * 0.24, G_MATS.steelDark);
      addBox(parent, mx, y - h * 0.42, z, len, h * 0.16, w, G_MATS.steel);
    };
    const addIBeamZ = (parent, x, y, z0, z1, h, w) => {
      const len = Math.abs(z1 - z0);
      const mz = (z0 + z1) * 0.5;
      addBox(parent, x, y + h * 0.42, mz, w, h * 0.16, len, G_MATS.steel);
      addBox(parent, x, y, mz, w * 0.24, h * 0.68, len, G_MATS.steelDark);
      addBox(parent, x, y - h * 0.42, mz, w, h * 0.16, len, G_MATS.steel);
    };

    addBox(gCeil, 0, ceilY + 0.34, 0, halfX * 2.08, 0.14, halfZ * 2.08, G_MATS.grout);
    for (const lz of [-4.6, 4.6]) {
      addIBeamX(gCeil, -halfX, halfX, ceilY - 0.12, lz, 0.30, 0.20);
    }
    for (const side of [-1, 1]) {
      addIBeamX(side > 0 ? gPosZ : gNegZ, -halfX, halfX, ceilY - 0.06, side * (halfZ - 0.16), 0.28, 0.20);
    }

    const beamXs = [-6.2, -3.1, 0.0, 3.1, 6.2];
    for (let bi = 0; bi < beamXs.length; bi++) {
      const bx = beamXs[bi];
      addIBeamZ(gCeil, bx, ceilY, -halfZ, halfZ, 0.36, 0.24);
      if (bi % 2 === 0) {
        for (const side of [-1, 1]) {
          const bBucket = side > 0 ? gPosZ : gNegZ;
          const colZ = side * (halfZ - 0.20);
          addBox(bBucket, bx, wallMidY, colZ, 0.24, wallH, 0.06, G_MATS.steel);
          addBox(bBucket, bx, wallMidY, colZ - side * 0.08, 0.10, wallH, 0.18, G_MATS.steelDark);
          addBox(bBucket, bx, floorY + 0.03, colZ - side * 0.05, 0.36, 0.06, 0.32, G_MATS.steelBrush, 0, 0, 0, !lowPerf);
          addBox(bBucket, bx, ceilY - 0.28, colZ - side * 0.14, 0.16, 0.34, 0.26, G_MATS.steel, 0, 0, 0, !lowPerf);
        }
      }
    }

    // Continuous overhead ceiling LED tubes
    const ledDropY = ceilY - 0.30;
    for (const lz of [-2.4, 0.0, 2.4]) {
      addBox(gCeil, 0, ledDropY + 0.035, lz, 13.6, 0.045, 0.13, G_MATS.steelDark);
      addBox(gCeil, 0, ledDropY, lz, 13.4, 0.034, 0.085, ledCeilMat);
      if (!lowPerf) {
        for (const hx of [-4.8, -1.6, 1.6, 4.8]) {
          addCyl(gCeil, hx, ledDropY + 0.18, lz, 0.014, 0.014, 0.28, G_MATS.chrome);
        }
      }
    }
    for (const bx of [-4.8, -1.6, 1.6, 4.8]) {
      if (!lowPerf) {
        addBox(gCeil, bx, ledDropY + 0.04, 0, 0.11, 0.04, 12.0, G_MATS.steelDark);
      }
      addBox(gCeil, bx, ledDropY + 0.01, 0, 0.075, 0.03, 11.8, ledCeilMat);
    }

    // 6. Automotive Workshop Equipment Around Perimeter (all tucked into NegZ / PosZ buckets)
    // A) Red & Graphite Rolling Tool Chest (-X, -Z corner)
    const tcX = -4.8;
    const tcZ = -7.8;
    addBox(gNegZ, tcX, floorY + 0.64, tcZ, 1.48, 1.06, 0.68, G_MATS.red, 0, 0, 0, !lowPerf);
    addBox(gNegZ, tcX, floorY + 1.24, tcZ - 0.04, 1.40, 0.22, 0.58, G_MATS.steelDark, 0, 0, 0, !lowPerf);
    if (!lowPerf) {
      addBox(gNegZ, tcX, floorY + 1.18, tcZ, 1.50, 0.03, 0.70, G_MATS.rubber);
      for (let di = 0; di < 5; di++) {
        const dy = floorY + 0.26 + di * 0.185;
        addBox(gNegZ, tcX, dy, tcZ + 0.345, 1.32, 0.14, 0.03, G_MATS.redDrawer, 0, 0, 0, true);
        addBox(gNegZ, tcX, dy + 0.035, tcZ + 0.365, 1.18, 0.022, 0.02, G_MATS.chrome);
      }
      addCyl(gNegZ, tcX - 0.80, floorY + 1.02, tcZ, 0.022, 0.022, 0.54, G_MATS.chrome, Math.PI * 0.5, 0, 0);
      for (const wx of [-0.62, 0.62]) {
        for (const wz of [-0.26, 0.26]) {
          addCyl(gNegZ, tcX + wx, floorY + 0.06, tcZ + wz, 0.06, 0.06, 0.05, G_MATS.rubber, 0, 0, Math.PI * 0.5);
        }
      }
      addBox(gNegZ, tcX - 0.26, floorY + 1.365, tcZ + 0.06, 0.36, 0.018, 0.04, G_MATS.chrome, 0.28);
      addBox(gNegZ, tcX + 0.18, floorY + 1.365, tcZ - 0.02, 0.28, 0.016, 0.035, G_MATS.chrome, -0.18);
    }

    // B) Mobile Telemetry & Dyno Console (+X, -Z corner)
    const dcX = 4.6;
    const dcZ = -7.3;
    addBox(gNegZ, dcX, floorY + 0.42, dcZ, 0.64, 0.62, 0.52, G_MATS.steel, -0.35, 0, 0, !lowPerf);
    addCyl(gNegZ, dcX, floorY + 1.15, dcZ - 0.06, 0.045, 0.045, 0.88, G_MATS.steelBrush);
    addBox(gNegZ, dcX - 0.05, floorY + 1.50, dcZ - 0.04, 1.12, 0.56, 0.06, G_MATS.steelDark, -0.35, -0.10, 0, !lowPerf);
    addBox(gNegZ, dcX - 0.03, floorY + 1.50, dcZ - 0.005, 1.02, 0.46, 0.02, G_MATS.screenDark, -0.35, -0.10, 0);
    if (!lowPerf) {
      addBox(gNegZ, dcX, floorY + 0.07, dcZ, 0.92, 0.06, 0.72, G_MATS.steelDark, -0.35, 0, 0, true);
      for (const wx of [-0.36, 0.36]) {
        for (const wz of [-0.26, 0.26]) {
          addCyl(gNegZ, dcX + wx * 0.9, floorY + 0.03, dcZ + wz * 0.9, 0.038, 0.038, 0.04, G_MATS.rubber, 0, 0, Math.PI * 0.5);
        }
      }
      addBox(gNegZ, dcX - 0.12, floorY + 0.64, dcZ + 0.24, 0.12, 0.022, 0.02, ledAmberMat, -0.35);
      addBox(gNegZ, dcX + 0.05, floorY + 0.92, dcZ + 0.14, 0.84, 0.04, 0.42, G_MATS.steelDark, -0.35, 0, 0, true);
      addBox(gNegZ, dcX - 0.20, floorY + 1.56, dcZ + 0.01, 0.52, 0.026, 0.022, ledCyanMat, -0.35, -0.10, 0.18);
      addBox(gNegZ, dcX - 0.16, floorY + 1.46, dcZ + 0.01, 0.48, 0.022, 0.022, ledAmberMat, -0.35, -0.10, -0.12);
      const cableCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(dcX - 0.2, 0.12, dcZ + 0.2),
        new THREE.Vector3(dcX - 0.9, 0.022, dcZ + 1.7),
        new THREE.Vector3(2.2, 0.022, -2.5),
      ]);
      const cableMesh = new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 18, 0.024, 8, false), G_MATS.rubber);
      cableMesh.receiveShadow = true;
      gNegZ.add(cableMesh);
    }

    // C) Steel Workbench with Bench Vice, Rotor & Caliper (-Z center)
    const wbX = 0.0;
    const wbZ = -8.25;
    addBox(gNegZ, wbX, floorY + 1.02, wbZ, 2.65, 0.09, 0.92, G_MATS.steelBrush, 0, 0, 0, !lowPerf);
    addBox(gNegZ, wbX, floorY + 1.26, wbZ - 0.42, 2.65, 0.42, 0.05, G_MATS.steelDark, 0, 0, 0, !lowPerf);
    for (const lx of [-1.22, 1.22]) {
      for (const lz of [-0.38, 0.38]) {
        addBox(gNegZ, wbX + lx, floorY + 0.50, wbZ + lz, 0.08, 1.00, 0.08, G_MATS.steel);
      }
    }
    if (!lowPerf) {
      addBox(gNegZ, wbX, floorY + 0.32, wbZ, 2.42, 0.04, 0.78, G_MATS.steelDark, 0, 0, 0, true);
      addBox(gNegZ, wbX - 0.95, floorY + 1.16, wbZ + 0.26, 0.22, 0.20, 0.30, G_MATS.blue, 0, 0, 0, true);
      addCyl(gNegZ, wbX - 0.95, floorY + 1.18, wbZ + 0.44, 0.018, 0.018, 0.22, G_MATS.chrome, Math.PI * 0.5, 0, 0);
      addCyl(gNegZ, wbX + 0.25, floorY + 1.09, wbZ + 0.05, 0.24, 0.24, 0.045, G_MATS.steelBrush);
      addBox(gNegZ, wbX + 0.44, floorY + 1.12, wbZ + 0.14, 0.14, 0.10, 0.18, G_MATS.red, 0.4, 0, 0, true);
      addCyl(gNegZ, wbX + 0.92, floorY + 1.19, wbZ - 0.05, 0.075, 0.075, 0.24, G_MATS.brass);
    }

    // D) Gas Cylinders + 200L Oil Drum + Pillar Fire Extinguisher (+Z / -X corner)
    const gdX = -5.8;
    const gdZ = 7.4;
    addCyl(gPosZ, gdX - 0.22, floorY + 0.88, gdZ, 0.17, 0.17, 1.55, G_MATS.tealCyl);
    addCyl(gPosZ, gdX + 0.22, floorY + 0.82, gdZ, 0.16, 0.16, 1.44, G_MATS.steel);
    const drX = gdX + 1.25;
    const drZ = gdZ + 0.25;
    addCyl(gPosZ, drX, floorY + 0.58, drZ, 0.36, 0.36, 1.16, G_MATS.steelDark);
    if (!lowPerf) {
      addBox(gPosZ, gdX, floorY + 0.04, gdZ, 0.96, 0.08, 0.52, G_MATS.steelDark, 0, 0, 0, true);
      for (const [ox, hy, matC] of [[-0.22, 1.65, G_MATS.tealCyl], [0.22, 1.54, G_MATS.steel]]) {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 12), matC);
        cap.position.set(gdX + ox, floorY + hy, gdZ);
        gPosZ.add(cap);
        addCyl(gPosZ, gdX + ox, floorY + hy + 0.21, gdZ, 0.042, 0.042, 0.12, G_MATS.brass);
      }
      for (const ry of [0.36, 0.78, 1.14]) {
        const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.365, 0.018, 8, 28), G_MATS.steelBrush);
        hoop.rotation.x = Math.PI * 0.5;
        hoop.position.set(drX, floorY + ry, drZ);
        gPosZ.add(hoop);
      }
      addCyl(gPosZ, -6.2, floorY + 0.95, halfZ - 0.42, 0.11, 0.11, 0.62, G_MATS.red);
      addCyl(gPosZ, -6.2, floorY + 1.32, halfZ - 0.42, 0.04, 0.04, 0.12, G_MATS.brass);

      // E) Racing Tire Stack + Hydraulic Racing Jack (+Z / +X)
      const trX = 5.4;
      const trZ = 7.3;
      for (let ti = 0; ti < 3; ti++) {
        const ty = floorY + 0.18 + ti * 0.34;
        const offX = ti === 2 ? 0.06 : 0;
        const tMesh = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.15, 12, 24), G_MATS.rubber);
        tMesh.rotation.x = Math.PI * 0.5;
        tMesh.position.set(trX + offX, ty, trZ);
        tMesh.castShadow = true;
        gPosZ.add(tMesh);
        addCyl(gPosZ, trX + offX, ty, trZ, 0.27, 0.27, 0.24, G_MATS.bronzeRim);
        addCyl(gPosZ, trX + offX, ty + 0.12, trZ, 0.10, 0.10, 0.05, G_MATS.steelDark);
      }

      const jkX = 3.2;
      const jkZ = 7.6;
      addBox(gPosZ, jkX, floorY + 0.09, jkZ, 0.96, 0.12, 0.38, G_MATS.red, 0.42, 0, 0, true);
      addCyl(gPosZ, jkX - 0.24, floorY + 0.17, jkZ - 0.10, 0.09, 0.09, 0.04, G_MATS.steelBrush);
      addCyl(gPosZ, jkX + 0.45, floorY + 0.56, jkZ + 0.20, 0.022, 0.022, 1.15, G_MATS.chrome, 0, 0.42, -0.78);

      // F) Air Hose Reel on -Z wall + Cable Protector Ramp
      addCyl(gNegZ, 0, floorY + 1.85, -halfZ + 0.34, 0.24, 0.24, 0.26, G_MATS.steel, 0, 0, Math.PI * 0.5);
      const hoseCoil = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.065, 10, 24), G_MATS.blue);
      hoseCoil.rotation.y = Math.PI * 0.5;
      hoseCoil.position.set(0, floorY + 1.85, -halfZ + 0.34);
      gNegZ.add(hoseCoil);

      addBox(gPosZ, -2.9, floorY + 0.03, 7.8, 1.45, 0.06, 0.38, G_MATS.rubber, 0.15, 0, 0, true);
      addBox(gPosZ, -2.9, floorY + 0.062, 7.8, 1.32, 0.012, 0.14, G_MATS.yellowRamp, 0.15);
    }
  }

  function updateCulling(cam) {
    if (!cam || !garageGroup.visible) return;
    const e = cam.position;
    for (let i = 0; i < clipNodes.length; i++) {
      const node = clipNodes[i];
      const side = node.userData.clipSide;
      const lim = node.userData.clipLim;
      if (side === 'posZ') node.visible = e.z <= lim;
      else if (side === 'negZ') node.visible = e.z >= lim;
      else if (side === 'posX') node.visible = e.x <= lim;
      else if (side === 'negX') node.visible = e.x >= lim;
      else if (side === 'ceil') node.visible = e.y <= lim;
    }
  }

  let currentThemeId = 'dark_studio';

  function applyThemeVisuals() {
    const t = STUDIO_THEMES[currentThemeId] || STUDIO_THEMES.dark_studio;
    const garageOn = window.__studioBg.isEnabled();

    scene.background.setHex(garageOn && currentThemeId === 'white_cyclo' ? 0x090d14 : t.bgColor);
    scene.fog.color.setHex(garageOn && currentThemeId === 'white_cyclo' ? 0x090d14 : t.fogColor);
    scene.fog.density = garageOn ? 0.014 : 0.032;

    floorMat.color.setHex(garageOn ? 0x0e121a : t.floorColor);
    floorMat.roughness = garageOn ? 0.22 : t.floorRoughness;
    floorMat.metalness = garageOn ? 0.72 : t.floorMetalness;

    discMat.color.setHex(!garageOn && currentThemeId === 'white_cyclo' ? 0xc8d0dc : 0x111621);
    ringMat.color.setHex(t.ringColor);
    wallAccentMat.color.setHex(t.ringColor);

    keyLight.color.setHex(t.keyColor);
    keyLight.intensity = t.keyIntensity;
    fillLight.color.setHex(t.fillColor);
    fillLight.intensity = t.fillIntensity;
    rimLight.color.setHex(t.rimColor);
    rimLight.intensity = t.rimIntensity;
    scene.environmentIntensity = t.envIntensity;

    softboxGroup.visible = !garageOn;
    neonGroup.visible = t.neonVisible;
  }

  function setTheme(themeId) {
    currentThemeId = themeId || 'dark_studio';
    applyThemeVisuals();
  }

  function refreshGarage() {
    rebuildGarageBay();
    applyThemeVisuals();
  }

  window.__studioBg.setHandler(() => refreshGarage());
  window.__perfMode.setHandler((isLow) => {
    renderer.setPixelRatio(isLow ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    refreshGarage();
  });

  if (window.__perfMode.isEnabled()) {
    renderer.setPixelRatio(1);
  }
  refreshGarage();

  return {
    setTheme,
    update: updateCulling,
    refreshGarage,
    turntableGroup,
    envTarget,
  };
}
"""
