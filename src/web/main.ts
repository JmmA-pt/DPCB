import type {
  AppState,
  BoardType,
  CompatSpec,
  HardwareBoard,
  PcbComponent,
  PcbTrace,
  Platform,
  SlotDescriptor,
  SlotRole,
  ThemeConfig,
  ThemeKey,
} from '../types';

declare global {
  interface Window {
    __BOARDS__?: HardwareBoard[];
  }
}

(function () {
  const BOARDS: HardwareBoard[] = Array.isArray(window.__BOARDS__) ? window.__BOARDS__ : [];

  const HARDWARE_TYPES: Array<{ key: BoardType; label: string }> = [
    { key: 'motherboard', label: 'Motherboard' },
    { key: 'gpu', label: 'GPU' },
    { key: 'cpu', label: 'CPU' },
    { key: 'ram', label: 'RAM' },
    { key: 'nvme', label: 'NVMe SSD' },
  ];

  const BUS_COLORS: Record<string, string> = {
    power: '#f59e0b',
    memory: '#38bdf8',
    pcie: '#a78bfa',
    data: '#10b981',
    storage: '#fb7185',
    clock: '#facc15',
    control: '#facc15',
    io: '#2dd4bf',
    audio: '#f472b6',
  };

  const CATEGORY_LABELS: Record<string, string> = {
    compute: 'Compute / Logic',
    memory: 'Memory',
    power: 'Power / VRM',
    expansion: 'Expansion / Interface',
    storage: 'Storage',
    io: 'I/O & Display',
    control: 'Control / Firmware',
    clock: 'Clocking',
    pcie: 'PCIe Interface',
    data: 'Interconnect',
    chassis: 'Mounting',
  };

  const PCB_THEMES: Record<ThemeKey, ThemeConfig> = {
    emerald: {
      boardFill: '#0b4a33',
      boardEdge: '#1b7a55',
      silkscreen: '#e2f5ea',
      gridStroke: 'rgba(255, 255, 255, 0.045)',
    },
    obsidian: {
      boardFill: '#121722',
      boardEdge: '#334155',
      silkscreen: '#cbd5e1',
      gridStroke: 'rgba(255, 255, 255, 0.035)',
    },
    cobalt: {
      boardFill: '#0c2748',
      boardEdge: '#2563eb',
      silkscreen: '#dbeafe',
      gridStroke: 'rgba(147, 197, 253, 0.06)',
    },
    crimson: {
      boardFill: '#451118',
      boardEdge: '#b91c1c',
      silkscreen: '#fee2e2',
      gridStroke: 'rgba(254, 202, 202, 0.05)',
    },
    blueprint: {
      boardFill: '#0a2540',
      boardEdge: '#38bdf8',
      silkscreen: '#bae6fd',
      gridStroke: 'rgba(56, 189, 248, 0.10)',
    },
  };

  const ROLE_COLORS: Record<SlotRole, string> = {
    cpu: '#38bdf8',
    ram: '#34d399',
    gpu: '#a855f7',
    nvme: '#fb7185',
  };

  const ROLE_TITLES: Record<SlotRole, string> = {
    cpu: 'CPU Socket',
    ram: 'RAM Slot',
    gpu: 'GPU / PCIe Slot',
    nvme: 'NVMe Storage Slot',
  };

  const state: AppState = {
    mode: 'browse',
    platform: 'pc',
    boardType: BOARDS.length ? BOARDS[0].boardType : 'motherboard',
    boardId: BOARDS.length ? BOARDS[0].id : '',
    assemble: {
      moboId: '',
      slots: {},
      activeSlotId: null,
      inspectPartId: null,
    },
    selectedKind: null,
    selectedId: null,
    theme: 'emerald',
    layers: {
      xray: false,
      silkscreen: true,
      vias: true,
      flow: true,
    },
    pan: { x: 0, y: 0, scale: 1 },
    dragging: false,
    dragStart: { x: 0, y: 0, panX: 0, panY: 0 },
    dragMoved: false,
  };

  function mustEl<T extends HTMLElement | SVGSVGElement>(id: string): T {
    const node = document.getElementById(id);
    if (!node) {
      throw new Error(`Missing required DOM element #${id}`);
    }
    return node as T;
  }

  const el = {
    startMenuOverlay: mustEl<HTMLDivElement>('startMenuOverlay'),
    choosePcBtn: mustEl<HTMLButtonElement>('choosePcBtn'),
    chooseMobileBtn: mustEl<HTMLButtonElement>('chooseMobileBtn'),
    openAssembleBtn: mustEl<HTMLButtonElement>('openAssembleBtn'),
    pcBoardCount: mustEl<HTMLSpanElement>('pcBoardCount'),
    mobileBoardCount: mustEl<HTMLSpanElement>('mobileBoardCount'),
    assembleMoboCount: mustEl<HTMLSpanElement>('assembleMoboCount'),
    platformSwitchBtn: mustEl<HTMLButtonElement>('platformSwitchBtn'),
    platformPillLabel: mustEl<HTMLSpanElement>('platformPillLabel'),
    topAssembleBtn: mustEl<HTMLButtonElement>('topAssembleBtn'),
    hardwareMenu: mustEl<HTMLDivElement>('hardwareMenu'),
    workspace: mustEl<HTMLDivElement>('workspaceShell'),
    toggleSpecsBtn: mustEl<HTMLButtonElement>('toggleSpecsBtn'),
    boardTypeTabs: mustEl<HTMLDivElement>('boardTypeTabs'),
    boardModelSelect: mustEl<HTMLSelectElement>('boardModelSelect'),
    zoomOutBtn: mustEl<HTMLButtonElement>('zoomOutBtn'),
    zoomInBtn: mustEl<HTMLButtonElement>('zoomInBtn'),
    zoomFitBtn: mustEl<HTMLButtonElement>('zoomFitBtn'),
    zoomReadout: mustEl<HTMLSpanElement>('zoomReadout'),
    pcbStage: mustEl<HTMLDivElement>('pcbStage'),
    pcbSvg: mustEl<SVGSVGElement>('pcbSvg'),
    pcbTooltip: mustEl<HTMLDivElement>('pcbTooltip'),
    slotQuickPicker: mustEl<HTMLDivElement>('slotQuickPicker'),
    overlayType: mustEl<HTMLSpanElement>('overlayType'),
    overlayFormFactor: mustEl<HTMLSpanElement>('overlayFormFactor'),
    overlayLayers: mustEl<HTMLSpanElement>('overlayLayers'),
    overlayTitle: mustEl<HTMLHeadingElement>('overlayTitle'),
    overlaySubtitle: mustEl<HTMLParagraphElement>('overlaySubtitle'),
    layerXrayBtn: mustEl<HTMLButtonElement>('layerXrayBtn'),
    layerSilkBtn: mustEl<HTMLButtonElement>('layerSilkBtn'),
    layerViasBtn: mustEl<HTMLButtonElement>('layerViasBtn'),
    layerFlowBtn: mustEl<HTMLButtonElement>('layerFlowBtn'),
    pcbThemeSelect: mustEl<HTMLSelectElement>('pcbThemeSelect'),
    clearSelectionBtn: mustEl<HTMLButtonElement>('clearSelectionBtn'),
    inspectorHost: mustEl<HTMLDivElement>('inspectorHost'),
  };

  function svgEl(tag: string, attrs?: Record<string, string | number | undefined>, children?: Array<Element | null>): SVGElement {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined && v !== null) node.setAttribute(k, String(v));
      }
    }
    if (Array.isArray(children)) {
      for (const ch of children) {
        if (ch) node.appendChild(ch);
      }
    }
    return node;
  }

  function svgText(x: number, y: number, text: string, attrs?: Record<string, string | number | undefined>): SVGTextElement {
    const t = svgEl('text', Object.assign({ x, y }, attrs || {})) as SVGTextElement;
    t.textContent = text;
    return t;
  }

  function formatRamCapacity(gb: number): string {
    if (gb <= 0) return '0 GB';
    if (gb >= 1024 && gb % 1024 === 0) {
      return `${gb.toLocaleString()} GB (${gb / 1024} TB)`;
    }
    return `${gb.toLocaleString()} GB`;
  }

  function formatStorageCapacity(gb: number): string {
    if (gb <= 0) return '0 GB';
    if (gb >= 1000) {
      const tb = gb / 1000;
      const tbText = Number.isInteger(tb) ? `${tb}` : tb.toFixed(2).replace(/\.?0+$/, '');
      return `${tbText} TB (${gb.toLocaleString()} GB)`;
    }
    return `${gb.toLocaleString()} GB`;
  }

  function formatPartChoiceLabel(part: HardwareBoard): string {
    const capParts: string[] = [];
    if (part.ramCapacityGb) capParts.push(formatRamCapacity(part.ramCapacityGb));
    if (part.storageCapacityGb) capParts.push(part.storageCapacityGb >= 1000 ? `${part.storageCapacityGb / 1000} TB` : `${part.storageCapacityGb} GB`);
    if (part.tdpWatts && (part.boardType === 'cpu' || part.boardType === 'gpu')) {
      capParts.push(`${part.tdpWatts}W`);
    }
    return capParts.length ? `${part.name} [${capParts.join(' • ')}]` : part.name;
  }

  interface AssembleTotals {
    totalWatts: number;
    recommendedPsuLabel: string;
    totalRamGb: number;
    ramSticks: number;
    totalStorageGb: number;
    storageDrives: number;
    cpuCount: number;
    cpuTotal: number;
    gpuCount: number;
    gpuTotal: number;
    ramSlotsTotal: number;
    storageSlotsTotal: number;
  }

  function computeAssembleTotals(mobo: HardwareBoard, slots: SlotDescriptor[]): AssembleTotals {
    let totalWatts = mobo.tdpWatts || 35;
    let totalRamGb = 0;
    let ramSticks = 0;
    let totalStorageGb = 0;
    let storageDrives = 0;
    let cpuCount = 0;
    let cpuTotal = 0;
    let gpuCount = 0;
    let gpuTotal = 0;
    let ramSlotsTotal = 0;
    let storageSlotsTotal = 0;

    for (const slot of slots) {
      if (slot.role === 'cpu') cpuTotal++;
      else if (slot.role === 'gpu') gpuTotal++;
      else if (slot.role === 'ram') ramSlotsTotal++;
      else if (slot.role === 'nvme') storageSlotsTotal++;

      const part = getBoardById(state.assemble.slots[slot.componentId]);
      if (!part) continue;

      totalWatts += part.tdpWatts || 0;
      if (slot.role === 'cpu') cpuCount++;
      else if (slot.role === 'gpu') gpuCount++;
      else if (slot.role === 'ram') {
        ramSticks++;
        totalRamGb += part.ramCapacityGb || 0;
      } else if (slot.role === 'nvme') {
        storageDrives++;
        totalStorageGb += part.storageCapacityGb || 0;
      }
    }

    let recommendedPsuLabel = '';
    if (mobo.platform === 'mobile') {
      recommendedPsuLabel = totalWatts <= 30 ? 'Fast Charge / PD' : `${Math.ceil((totalWatts * 1.2) / 10) * 10}W USB-PD / Adapter`;
    } else if (mobo.id === 'dgx_spark_pcb') {
      recommendedPsuLabel = '240W USB-PD EPR';
    } else {
      const psuWatts = Math.max(450, Math.ceil((totalWatts * 1.25) / 50) * 50);
      recommendedPsuLabel = `Rec. ${psuWatts}W PSU`;
    }

    return {
      totalWatts,
      recommendedPsuLabel,
      totalRamGb,
      ramSticks,
      totalStorageGb,
      storageDrives,
      cpuCount,
      cpuTotal,
      gpuCount,
      gpuTotal,
      ramSlotsTotal,
      storageSlotsTotal,
    };
  }

  function escapeHtml(str: unknown): string {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getBoardById(id: string | null | undefined): HardwareBoard | null {
    if (!id) return null;
    return BOARDS.find((b) => b.id === id) || null;
  }

  function getMotherboards(): HardwareBoard[] {
    return BOARDS.filter((b) => b.boardType === 'motherboard' && Boolean(b.compat));
  }

  function isGpuSlotComponent(comp: PcbComponent): boolean {
    if (comp.kind === 'pcie_slot') {
      return /gpu|x16|mxm/i.test(comp.name) || comp.id.includes('x16') || comp.id.startsWith('pcie_s');
    }
    return comp.id === 'lap_dgpu';
  }

  function isNvmeSlotComponent(comp: PcbComponent): boolean {
    if (comp.kind === 'm2_slot') {
      return !/wi-fi|wifi|bluetooth/i.test(comp.name);
    }
    return comp.id === 'ph_ufs';
  }

  function isRamSlotComponent(comp: PcbComponent): boolean {
    if (comp.kind === 'dimm_slot' || comp.kind === 'ram_slot') return true;
    if (comp.kind === 'dram_ic') {
      return !/ufs|nand|rom/i.test(comp.name) && comp.id !== 'ph_ufs';
    }
    return false;
  }

  function getMotherboardSlots(mobo: HardwareBoard): SlotDescriptor[] {
    const compat: CompatSpec = mobo.compat || {
      cpus: [],
      gpus: [],
      rams: [],
      nvmes: [],
      socketLabel: 'Matched Socket',
      gpuSlotLabel: 'Matched GPU Slot',
      ramSlotLabel: 'Matched RAM',
      nvmeSlotLabel: 'Matched NVMe',
    };

    const slots: SlotDescriptor[] = [];

    // 1. CPU sockets (supports dual-CPU boards like EPYC 2P E-ATX)
    const cpuComps = mobo.components.filter((c) => c.kind === 'cpu_socket');
    const cpuTargets = cpuComps.length
      ? cpuComps
      : mobo.components.filter((c) => c.kind === 'gpu_die' && /soc|apu|cpu/i.test(c.name));

    cpuTargets.forEach((c, idx) => {
      slots.push({
        componentId: c.id,
        role: 'cpu',
        label: c.name,
        designator: c.designator,
        compatLabel: compat.socketLabel,
        options: compat.cpus || [],
        allowEmpty: idx > 0,
      });
    });

    // 2. RAM slots
    const ramTargets = mobo.components.filter(isRamSlotComponent);
    if (ramTargets.length) {
      ramTargets.forEach((c, idx) => {
        slots.push({
          componentId: c.id,
          role: 'ram',
          label: c.name,
          designator: c.designator,
          compatLabel: compat.ramSlotLabel,
          options: compat.rams || [],
          allowEmpty: idx > 0,
        });
      });
    } else if ((compat.rams || []).length) {
      // PoP stacked LPDDR5X on smartphone SoC
      slots.push({
        componentId: '__ram_pop__',
        role: 'ram',
        label: 'Stacked PoP Memory Channel',
        designator: 'POP_RAM',
        compatLabel: compat.ramSlotLabel,
        options: compat.rams || [],
        allowEmpty: false,
      });
    }

    // 3. GPU slots
    const gpuTargets = mobo.components.filter(isGpuSlotComponent);
    if (gpuTargets.length) {
      gpuTargets.forEach((c, idx) => {
        slots.push({
          componentId: c.id,
          role: 'gpu',
          label: c.name,
          designator: c.designator,
          compatLabel: compat.gpuSlotLabel,
          options: compat.gpus || [],
          allowEmpty: idx > 0,
        });
      });
    } else if ((compat.gpus || []).length) {
      slots.push({
        componentId: '__igpu__',
        role: 'gpu',
        label: 'Integrated SoC / APU Graphics',
        designator: 'iGPU',
        compatLabel: compat.gpuSlotLabel,
        options: compat.gpus || [],
        allowEmpty: false,
      });
    }

    // 4. NVMe / UFS Storage slots
    const nvmeTargets = mobo.components.filter(isNvmeSlotComponent);
    nvmeTargets.forEach((c, idx) => {
      slots.push({
        componentId: c.id,
        role: 'nvme',
        label: c.name,
        designator: c.designator,
        compatLabel: compat.nvmeSlotLabel,
        options: compat.nvmes || [],
        allowEmpty: idx > 0,
      });
    });

    return slots;
  }

  function findSlotByComponentId(mobo: HardwareBoard, compId: string): SlotDescriptor | null {
    return getMotherboardSlots(mobo).find((s) => s.componentId === compId) || null;
  }

  function syncAssembleDefaults(moboId: string, resetSlots = false): HardwareBoard | null {
    const mobos = getMotherboards();
    const mobo = mobos.find((m) => m.id === moboId) || mobos[0] || null;
    if (!mobo) return null;

    const changedMobo = state.assemble.moboId !== mobo.id;
    state.assemble.moboId = mobo.id;
    const slots = getMotherboardSlots(mobo);
    const nextMap: Record<string, string> = changedMobo || resetSlots ? {} : { ...state.assemble.slots };

    const seenPrimary: Record<SlotRole, boolean> = { cpu: false, ram: false, gpu: false, nvme: false };

    for (const slot of slots) {
      const currentVal = nextMap[slot.componentId];
      const valid = Boolean(currentVal && slot.options.includes(currentVal));

      if (slot.role === 'cpu') {
        // Populate ALL CPU sockets (e.g. Socket 0 & Socket 1 on 2P board) by default when switching mobo
        if (changedMobo || resetSlots) {
          nextMap[slot.componentId] = slot.options[0] || '';
        } else if (currentVal !== '' && !valid) {
          nextMap[slot.componentId] = slot.options[0] || '';
        }
        seenPrimary.cpu = true;
      } else if (!seenPrimary[slot.role]) {
        seenPrimary[slot.role] = true;
        nextMap[slot.componentId] = valid ? currentVal : (slot.options[0] || '');
      } else {
        if (currentVal && !valid) {
          nextMap[slot.componentId] = '';
        } else if (nextMap[slot.componentId] === undefined) {
          nextMap[slot.componentId] = '';
        }
      }
    }

    state.assemble.slots = nextMap;

    if (state.assemble.activeSlotId && !slots.some((s) => s.componentId === state.assemble.activeSlotId)) {
      state.assemble.activeSlotId = null;
    }

    const mountedIds = Object.values(nextMap).filter(Boolean);
    if (state.assemble.inspectPartId && !mountedIds.includes(state.assemble.inspectPartId)) {
      state.assemble.inspectPartId = null;
    }

    return mobo;
  }

  function getActiveBoard(): HardwareBoard | null {
    if (state.mode === 'assemble') {
      const mobo = syncAssembleDefaults(state.assemble.moboId);
      if (state.assemble.inspectPartId) {
        const part = getBoardById(state.assemble.inspectPartId);
        if (part) return part;
      }
      if (mobo) return mobo;
    }
    return getBoardById(state.boardId) || BOARDS[0] || null;
  }

  function getComponentById(board: HardwareBoard | null, id: string | null): PcbComponent | null {
    return board && id ? board.components.find((c) => c.id === id) || null : null;
  }

  function getTraceById(board: HardwareBoard | null, id: string | null): PcbTrace | null {
    return board && id ? board.traces.find((t) => t.id === id) || null : null;
  }

  function getConnectedTraceIds(board: HardwareBoard | null, compId: string | null): Set<string> {
    if (!board || !compId) return new Set();
    const ids = new Set<string>();
    for (const tr of board.traces) {
      if (tr.from === compId || tr.to === compId) ids.add(tr.id);
    }
    return ids;
  }

  function getBusColor(busType: string): string {
    return BUS_COLORS[busType] || '#38bdf8';
  }

  /* ======================== 2D COMPONENT DRAWING ======================== */
  function drawComponentGraphic(comp: PcbComponent, theme: ThemeConfig, isSlotTarget: boolean): SVGElement {
    const g = svgEl('g', {
      class: `pcb-comp${isSlotTarget ? ' is-slot-target' : ''}`,
      'data-comp-id': comp.id,
    });
    const { x, y, w, h, kind, designator, hasHeatsink, heatsinkLabel, meta } = comp;
    const cx = x + w / 2;
    const cy = y + h / 2;

    g.appendChild(svgEl('rect', { x: x - 3, y: y - 3, width: w + 6, height: h + 6, fill: 'transparent' }));

    if (kind === 'mounting_hole') {
      const r = Math.min(w, h) * 0.48;
      g.appendChild(svgEl('circle', { cx, cy, r, fill: '#d4af37', stroke: '#856404', 'stroke-width': 1.2 }));
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        g.appendChild(svgEl('circle', { cx: cx + Math.cos(a) * (r * 0.72), cy: cy + Math.sin(a) * (r * 0.72), r: 1.3, fill: '#1e293b' }));
      }
      g.appendChild(svgEl('circle', { cx, cy, r: r * 0.44, fill: '#05080e', stroke: '#fef08a', 'stroke-width': 0.8 }));
    } else if (kind === 'cpu_socket') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 10, fill: '#1f2937', stroke: '#94a3b8', 'stroke-width': 2.5 }));
      g.appendChild(svgEl('rect', { x: x + 8, y: y + 8, width: w - 16, height: h - 16, rx: 6, fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 1.5 }));
      g.appendChild(svgEl('rect', { x: x + 22, y: y + 22, width: w - 44, height: h - 44, rx: 4, fill: '#0f172a', stroke: '#d4af37', 'stroke-width': 1.4 }));
      g.appendChild(svgEl('polygon', { points: `${x + 12},${y + 12} ${x + 28},${y + 12} ${x + 12},${y + 28}`, fill: '#facc15' }));
      const padStartX = x + 30;
      const padStartY = y + 30;
      const padSpanW = w - 60;
      const padSpanH = h - 60;
      for (let r = 0; r < 10; r++) {
        for (let c = 0; c < 10; c++) {
          if (r >= 3 && r <= 6 && c >= 3 && c <= 6) continue;
          const px = padStartX + (c + 0.5) * (padSpanW / 10);
          const py = padStartY + (r + 0.5) * (padSpanH / 10);
          g.appendChild(svgEl('rect', { x: px - 2.2, y: py - 2.2, width: 4.4, height: 4.4, rx: 0.7, fill: '#eab308', opacity: 0.85 }));
        }
      }
      g.appendChild(svgEl('rect', { x: cx - 26, y: cy - 26, width: 52, height: 52, rx: 4, fill: '#1e293b', stroke: '#475569', 'stroke-width': 1 }));
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          g.appendChild(svgEl('rect', { x: cx - 19 + c * 10, y: cy - 16 + r * 12, width: 7, height: 5, rx: 1, fill: '#b45309', stroke: '#fde68a', 'stroke-width': 0.5 }));
        }
      }
      g.appendChild(svgEl('path', {
        d: `M ${x + w + 2},${y + 26} L ${x + w + 9},${y + 26} L ${x + w + 9},${y + h - 22} L ${x + w + 2},${y + h - 22}`,
        fill: 'none', stroke: '#cbd5e1', 'stroke-width': 3, 'stroke-linecap': 'round',
      }));
      g.appendChild(svgText(cx, cy + 3, designator, { 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 12, 'font-weight': 800, 'letter-spacing': '0.08em' }));
    } else if (kind === 'gpu_die') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 10, fill: '#064e3b', stroke: '#34d399', 'stroke-width': 2 }));
      for (let i = 0; i < 9; i++) {
        const px = x + 22 + i * ((w - 44) / 8);
        g.appendChild(svgEl('rect', { x: px - 4, y: y + 10, width: 8, height: 5, rx: 1, fill: '#b45309', stroke: '#fde68a', 'stroke-width': 0.5 }));
        g.appendChild(svgEl('rect', { x: px - 4, y: y + h - 15, width: 8, height: 5, rx: 1, fill: '#b45309', stroke: '#fde68a', 'stroke-width': 0.5 }));
      }
      for (let i = 0; i < 7; i++) {
        const py = y + 32 + i * ((h - 64) / 6);
        g.appendChild(svgEl('rect', { x: x + 10, y: py - 4, width: 5, height: 8, rx: 1, fill: '#b45309', stroke: '#fde68a', 'stroke-width': 0.5 }));
        g.appendChild(svgEl('rect', { x: x + w - 15, y: py - 4, width: 5, height: 8, rx: 1, fill: '#b45309', stroke: '#fde68a', 'stroke-width': 0.5 }));
      }
      g.appendChild(svgEl('rect', { x: x + 28, y: y + 28, width: w - 56, height: h - 56, rx: 4, fill: 'url(#siliconGrad)', stroke: '#94a3b8', 'stroke-width': 1.8 }));
      for (let gx = x + 44; gx < x + w - 40; gx += 22) {
        g.appendChild(svgEl('line', { x1: gx, y1: y + 34, x2: gx, y2: y + h - 34, stroke: 'rgba(56, 189, 248, 0.25)', 'stroke-width': 1 }));
      }
      for (let gy = y + 44; gy < y + h - 40; gy += 22) {
        g.appendChild(svgEl('line', { x1: x + 34, y1: gy, x2: x + w - 34, y2: gy, stroke: 'rgba(56, 189, 248, 0.25)', 'stroke-width': 1 }));
      }
      g.appendChild(svgText(cx, cy + 4, designator, { 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 12.5, 'font-weight': 800, 'letter-spacing': '0.08em' }));
    } else if (kind === 'vram_bank') {
      const horiz = !meta || meta.orientation !== 'vertical';
      const chips = Number(meta && meta.chips) || 4;
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 5, fill: 'rgba(15, 23, 42, 0.48)', stroke: '#334155', 'stroke-width': 1 }));
      if (horiz) {
        const cw = (w - 14) / chips;
        for (let i = 0; i < chips; i++) {
          const cx0 = x + 7 + i * cw;
          g.appendChild(svgEl('rect', { x: cx0 + 3, y: y + 5, width: cw - 6, height: h - 10, rx: 3, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.2 }));
          g.appendChild(svgEl('circle', { cx: cx0 + 9, cy: y + 11, r: 1.8, fill: '#facc15' }));
          g.appendChild(svgText(cx0 + cw / 2, cy + 3, `VRAM${i + 1}`, { 'text-anchor': 'middle', fill: '#94a3b8', 'font-size': 7.5, 'font-weight': 700 }));
        }
      } else {
        const ch = (h - 14) / chips;
        for (let i = 0; i < chips; i++) {
          const cy0 = y + 7 + i * ch;
          g.appendChild(svgEl('rect', { x: x + 5, y: cy0 + 3, width: w - 10, height: ch - 6, rx: 3, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.2 }));
          g.appendChild(svgEl('circle', { cx: x + 11, cy: cy0 + 9, r: 1.8, fill: '#facc15' }));
          g.appendChild(svgText(cx, cy0 + ch / 2 + 3, `VRAM${i + 1}`, { 'text-anchor': 'middle', fill: '#94a3b8', 'font-size': 7.2, 'font-weight': 700 }));
        }
      }
    } else if (kind === 'pcie_fingers') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: '#0c3a27', stroke: '#64748b', 'stroke-width': 1.4 }));
      if (w >= h) {
        const step = 6.5;
        const notch1 = x + w * 0.24;
        const notch2 = x + w * 0.56;
        for (let px = x + 8; px < x + w - 8; px += step) {
          if (Math.abs(px - notch1) < 5 || (w > 500 && Math.abs(px - notch2) < 5)) continue;
          g.appendChild(svgEl('rect', { x: px, y: y + 5, width: 3.6, height: h - 9, rx: 1, fill: '#eab308', opacity: 0.92 }));
        }
        g.appendChild(svgText(cx, y + 16, designator, { 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 8.5, 'font-weight': 800 }));
      } else {
        const step = 6.5;
        const notch = y + h * 0.28;
        for (let py = y + 8; py < y + h - 8; py += step) {
          if (Math.abs(py - notch) < 5) continue;
          g.appendChild(svgEl('rect', { x: x + 5, y: py, width: w - 9, height: 3.6, rx: 1, fill: '#eab308', opacity: 0.92 }));
        }
        g.appendChild(svgText(cx, cy + 3, designator, { 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 8, 'font-weight': 800 }));
      }
    } else if (kind === 'display_io') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: '#334155', stroke: '#cbd5e1', 'stroke-width': 1.8 }));
      const ports = ['DP 2.1', 'DP 2.1', 'DP 2.1', 'HDMI'];
      const ph = (h - 20) / ports.length;
      for (let i = 0; i < ports.length; i++) {
        const py = y + 10 + i * ph;
        g.appendChild(svgEl('rect', { x: x + 6, y: py + 4, width: w - 12, height: ph - 10, rx: 3, fill: '#0f172a', stroke: '#94a3b8', 'stroke-width': 1.2 }));
        g.appendChild(svgText(cx, py + ph / 2 + 3, ports[i], { 'text-anchor': 'middle', fill: '#e2e8f0', 'font-size': 8.2, 'font-weight': 700 }));
      }
    } else if (kind === 'gold_pads') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 5, fill: 'rgba(15, 23, 42, 0.72)', stroke: '#eab308', 'stroke-width': 1.2 }));
      const cols = Math.max(4, Math.floor((w - 12) / 14));
      const rows = Math.max(2, Math.floor((h - 12) / 14));
      const cw = (w - 12) / cols;
      const rh = (h - 12) / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          g.appendChild(svgEl('rect', {
            x: x + 6 + c * cw + cw * 0.22,
            y: y + 6 + r * rh + rh * 0.22,
            width: Math.max(4, cw * 0.55),
            height: Math.max(4, rh * 0.55),
            rx: 1,
            fill: '#eab308',
            opacity: 0.78,
          }));
        }
      }
      g.appendChild(svgText(cx, cy + 4, designator, { 'text-anchor': 'middle', fill: '#fef08a', 'font-size': 10, 'font-weight': 800 }));
    } else if (kind === 'silicon_block') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 6, fill: 'url(#siliconGrad)', stroke: '#38bdf8', 'stroke-width': 1.8 }));
      for (let gx = x + 28; gx < x + w - 16; gx += 32) {
        g.appendChild(svgEl('line', { x1: gx, y1: y + 8, x2: gx, y2: y + h - 8, stroke: 'rgba(56, 189, 248, 0.22)', 'stroke-width': 1 }));
      }
      for (let gy = y + 28; gy < y + h - 16; gy += 32) {
        g.appendChild(svgEl('line', { x1: x + 8, y1: gy, x2: x + w - 8, y2: gy, stroke: 'rgba(56, 189, 248, 0.22)', 'stroke-width': 1 }));
      }
      g.appendChild(svgText(cx, cy + 4, designator, { 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 12, 'font-weight': 800, 'letter-spacing': '0.06em' }));
    } else if (kind === 'dram_ic') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('rect', { x: x + 7, y: y + 7, width: w - 14, height: h - 14, rx: 2, fill: '#1e293b', stroke: '#334155', 'stroke-width': 1 }));
      g.appendChild(svgEl('circle', { cx: x + 13, cy: y + 13, r: 2.3, fill: '#facc15' }));
      g.appendChild(svgText(cx, cy + 3, designator, { 'text-anchor': 'middle', fill: '#e2e8f0', 'font-size': 9.2, 'font-weight': 800 }));
    } else if (kind === 'dram_bank') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 5, fill: '#0c1c30', stroke: '#38bdf8', 'stroke-width': 1.6 }));
      const subW = (w - 18) / 2;
      const subH = (h - 32) / 2;
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 2; c++) {
          const sx = x + 6 + c * (subW + 6);
          const sy = y + 22 + r * (subH + 6);
          g.appendChild(svgEl('rect', { x: sx, y: sy, width: subW, height: subH, rx: 2, fill: '#082f49', stroke: '#0ea5e9', 'stroke-width': 0.9 }));
          for (let ly = sy + 8; ly < sy + subH - 4; ly += 8) {
            g.appendChild(svgEl('line', { x1: sx + 3, y1: ly, x2: sx + subW - 3, y2: ly, stroke: 'rgba(56, 189, 248, 0.35)', 'stroke-width': 0.7 }));
          }
          for (let lx = sx + 8; lx < sx + subW - 4; lx += 8) {
            g.appendChild(svgEl('line', { x1: lx, y1: sy + 3, x2: lx, y2: sy + subH - 3, stroke: 'rgba(16, 185, 129, 0.32)', 'stroke-width': 0.7 }));
          }
        }
      }
      g.appendChild(svgText(cx, y + 15, designator, { 'text-anchor': 'middle', fill: '#e0f2fe', 'font-size': 10.5, 'font-weight': 800 }));
    } else if (kind === 'dimm_slot') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 3, fill: '#0f172a', stroke: '#475569', 'stroke-width': 1.4 }));
      g.appendChild(svgEl('rect', { x: x - 2, y: y - 4, width: w + 4, height: 12, rx: 2, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
      g.appendChild(svgEl('rect', { x: x - 2, y: y + h - 8, width: w + 4, height: 12, rx: 2, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
      const innerX = x + w * 0.28;
      const innerW = w * 0.44;
      g.appendChild(svgEl('rect', { x: innerX, y: y + 12, width: innerW, height: h - 24, fill: '#020617' }));
      const notchY = y + h * 0.54;
      g.appendChild(svgEl('rect', { x: innerX - 1, y: notchY, width: innerW + 2, height: 8, fill: '#475569' }));
      for (let py = y + 16; py < y + h - 16; py += 6) {
        if (Math.abs(py - notchY) < 7) continue;
        g.appendChild(svgEl('line', { x1: x + 4, y1: py, x2: x + w - 4, y2: py, stroke: '#eab308', 'stroke-width': 1.1, opacity: 0.78 }));
      }
    } else if (kind === 'pcie_slot') {
      const reinforced = Boolean(meta && meta.reinforced);
      g.appendChild(svgEl('rect', {
        x, y, width: w, height: h, rx: 4,
        fill: reinforced ? '#94a3b8' : '#0f172a',
        stroke: reinforced ? '#e2e8f0' : '#475569',
        'stroke-width': reinforced ? 2 : 1.4,
      }));
      g.appendChild(svgEl('rect', { x: x + 6, y: y + 5, width: w - 22, height: h - 10, rx: 2, fill: '#020617' }));
      const keyX = x + 42;
      g.appendChild(svgEl('rect', { x: keyX, y: y + 4, width: 8, height: h - 8, fill: reinforced ? '#cbd5e1' : '#334155' }));
      for (let px = x + 12; px < x + w - 24; px += 5) {
        if (px > keyX - 2 && px < keyX + 10) continue;
        g.appendChild(svgEl('line', { x1: px, y1: y + 7, x2: px, y2: y + h - 7, stroke: '#facc15', 'stroke-width': 1.2, opacity: 0.85 }));
      }
      g.appendChild(svgEl('rect', { x: x + w - 16, y: y - 3, width: 18, height: h + 6, rx: 3, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
    } else if (kind === 'm2_slot') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: 'rgba(15, 23, 42, 0.7)', stroke: '#64748b', 'stroke-dasharray': '5 3', 'stroke-width': 1.2 }));
      g.appendChild(svgEl('rect', { x, y: y + 3, width: 22, height: h - 6, rx: 2, fill: '#0f172a', stroke: '#94a3b8', 'stroke-width': 1.2 }));
      for (let py = y + 7; py < y + h - 7; py += 4) {
        g.appendChild(svgEl('line', { x1: x + 4, y1: py, x2: x + 18, y2: py, stroke: '#eab308', 'stroke-width': 1.2 }));
      }
      g.appendChild(svgEl('circle', { cx: x + w * 0.72, cy, r: 4, fill: '#eab308', stroke: '#0f172a', 'stroke-width': 1 }));
      g.appendChild(svgEl('circle', { cx: x + w - 12, cy, r: 5.5, fill: '#eab308', stroke: '#0f172a', 'stroke-width': 1.2 }));
      g.appendChild(svgEl('circle', { cx: x + w - 12, cy, r: 2.4, fill: '#0f172a' }));
      g.appendChild(svgText(cx + 8, cy + 4, `${designator} NVMe`, { 'text-anchor': 'middle', fill: '#94a3b8', 'font-size': 10.5, 'font-weight': 700 }));
    } else if (kind === 'vrm_bank') {
      const horiz = !meta || meta.orientation !== 'vertical';
      const phases = Number(meta && meta.phases) || 8;
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 6, fill: 'rgba(15, 23, 42, 0.55)', stroke: '#475569', 'stroke-width': 1 }));
      if (horiz) {
        const step = (w - 14) / phases;
        for (let i = 0; i < phases; i++) {
          const sx = x + 7 + i * step;
          g.appendChild(svgEl('circle', { cx: sx + step * 0.45, cy: y + 12, r: 6.5, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1 }));
          g.appendChild(svgEl('path', { d: `M ${sx + step * 0.45 - 6},${y + 12} A 6 6 0 0 1 ${sx + step * 0.45 + 6},${y + 12}`, fill: '#1d4ed8' }));
          g.appendChild(svgEl('rect', { x: sx + 3, y: y + 23, width: Math.max(10, step - 6), height: 14, rx: 2, fill: '#0f172a', stroke: '#94a3b8', 'stroke-width': 0.8 }));
          g.appendChild(svgEl('rect', { x: sx + 2, y: y + 41, width: Math.max(12, step - 4), height: 20, rx: 2.5, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
          g.appendChild(svgText(sx + step * 0.5, y + 54, 'R22', { 'text-anchor': 'middle', fill: '#cbd5e1', 'font-size': 6.8, 'font-weight': 700 }));
        }
      } else {
        const step = (h - 14) / phases;
        for (let i = 0; i < phases; i++) {
          const sy = y + 7 + i * step;
          g.appendChild(svgEl('circle', { cx: x + 12, cy: sy + step * 0.48, r: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1 }));
          g.appendChild(svgEl('path', { d: `M ${x + 12},${sy + step * 0.48 - 5.5} A 5.5 5.5 0 0 1 ${x + 12},${sy + step * 0.48 + 5.5}`, fill: '#1d4ed8' }));
          g.appendChild(svgEl('rect', { x: x + 23, y: sy + 2, width: 15, height: Math.max(10, step - 4), rx: 2, fill: '#0f172a', stroke: '#94a3b8', 'stroke-width': 0.8 }));
          g.appendChild(svgEl('rect', { x: x + 42, y: sy + 2, width: 22, height: Math.max(11, step - 4), rx: 2.5, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
        }
      }
    } else if (kind === 'pch_chip') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 6, fill: '#064e3b', stroke: '#10b981', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('rect', { x: x + 22, y: y + 22, width: w - 44, height: h - 44, rx: 3, fill: '#1e293b', stroke: '#94a3b8', 'stroke-width': 1.5 }));
      g.appendChild(svgEl('rect', { x: x + 30, y: y + 30, width: w - 60, height: h - 60, rx: 2, fill: '#38bdf8', opacity: 0.25 }));
      for (let i = 0; i < 6; i++) {
        g.appendChild(svgEl('rect', { x: x + 18 + i * 14, y: y + 8, width: 7, height: 4, fill: '#b45309' }));
        g.appendChild(svgEl('rect', { x: x + 18 + i * 14, y: y + h - 12, width: 7, height: 4, fill: '#b45309' }));
      }
      g.appendChild(svgText(cx, cy + 4, designator, { 'text-anchor': 'middle', fill: '#e2e8f0', 'font-size': 11, 'font-weight': 800 }));
    } else if (kind === 'atx_24' || kind === 'eps_8') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.8 }));
      const cols = kind === 'atx_24' ? 2 : Math.max(4, Math.round(w / 14));
      const rows = kind === 'atx_24' ? 12 : 2;
      const cw = (w - 10) / cols;
      const rh = (h - 10) / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = x + 5 + c * cw + cw * 0.2;
          const py = y + 5 + r * rh + rh * 0.2;
          g.appendChild(svgEl('rect', { x: px, y: py, width: cw * 0.6, height: rh * 0.6, rx: 1, fill: '#1e293b', stroke: '#eab308', 'stroke-width': 0.9 }));
        }
      }
    } else if (kind === 'cmos_battery') {
      const r = Math.min(w, h) * 0.46;
      g.appendChild(svgEl('circle', { cx, cy, r: r + 3, fill: '#0f172a', stroke: '#475569', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('circle', { cx, cy, r: r - 2, fill: '#cbd5e1', stroke: '#94a3b8', 'stroke-width': 1.2 }));
      g.appendChild(svgEl('circle', { cx, cy, r: r - 6, fill: '#e2e8f0', opacity: 0.7 }));
      g.appendChild(svgText(cx, cy - 2, 'CR2032', { 'text-anchor': 'middle', fill: '#334155', 'font-size': 7.5, 'font-weight': 800 }));
      g.appendChild(svgText(cx, cy + 9, '+ 3V', { 'text-anchor': 'middle', fill: '#334155', 'font-size': 8.5, 'font-weight': 800 }));
    } else if (kind === 'sata_port') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 4, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.5 }));
      const count = Math.max(2, Math.round(h / 32));
      const bh = (h - 10) / count;
      for (let i = 0; i < count; i++) {
        const py = y + 5 + i * bh;
        g.appendChild(svgEl('rect', { x: x + 5, y: py + 2, width: w - 10, height: bh - 4, rx: 2, fill: '#1e293b', stroke: '#475569', 'stroke-width': 1 }));
        g.appendChild(svgEl('path', { d: `M ${x + 12},${py + 8} L ${x + w - 14},${py + 8} L ${x + w - 14},${py + bh - 8}`, fill: 'none', stroke: '#eab308', 'stroke-width': 2.2 }));
      }
    } else if (kind === 'rear_io') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 5, fill: '#1e293b', stroke: '#94a3b8', 'stroke-width': 1.8 }));
      const labels = ['USB4 / C', 'USB 3.2', 'DP / HDMI', '2.5G LAN', 'AUDIO'];
      const colors = ['#0ea5e9', '#ef4444', '#64748b', '#eab308', '#ec4899'];
      const bh = (h - 18) / labels.length;
      for (let i = 0; i < labels.length; i++) {
        const py = y + 9 + i * bh;
        g.appendChild(svgEl('rect', { x: x + 7, y: py + 3, width: w - 14, height: bh - 6, rx: 3, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 1 }));
        g.appendChild(svgEl('rect', { x: x + 10, y: py + 7, width: 8, height: bh - 14, rx: 1.5, fill: colors[i] }));
        g.appendChild(svgText(cx + 5, py + bh / 2 + 3, labels[i], { 'text-anchor': 'middle', fill: '#f1f5f9', 'font-size': 8.2, 'font-weight': 700 }));
      }
    } else if (kind === 'ic_qfp') {
      for (let px = x + 6; px < x + w - 5; px += 7) {
        g.appendChild(svgEl('line', { x1: px, y1: y - 4, x2: px, y2: y + h + 4, stroke: '#cbd5e1', 'stroke-width': 1.8 }));
      }
      for (let py = y + 6; py < y + h - 5; py += 7) {
        g.appendChild(svgEl('line', { x1: x - 4, y1: py, x2: x + w + 4, y2: py, stroke: '#cbd5e1', 'stroke-width': 1.8 }));
      }
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 3, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.4 }));
      g.appendChild(svgEl('circle', { cx: x + 7, cy: y + 7, r: 2.2, fill: '#facc15' }));
      g.appendChild(svgText(cx, cy + 3, designator, { 'text-anchor': 'middle', fill: '#cbd5e1', 'font-size': 8.5, 'font-weight': 700 }));
    } else if (kind === 'audio_caps') {
      const count = 5;
      const step = h / count;
      for (let i = 0; i < count; i++) {
        const capY = y + step * (i + 0.5);
        g.appendChild(svgEl('circle', { cx, cy: capY, r: 9.5, fill: '#d97706', stroke: '#fef08a', 'stroke-width': 1.2 }));
        g.appendChild(svgEl('path', { d: `M ${cx - 8},${capY} A 8 8 0 0 1 ${cx + 8},${capY}`, fill: '#1e293b' }));
      }
    } else if (kind === 'post_led') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 5, fill: '#090d16', stroke: '#475569', 'stroke-width': 1.5 }));
      g.appendChild(svgEl('rect', { x: x + 8, y: y + 8, width: w - 16, height: 38, rx: 3, fill: '#1f0a10', stroke: '#f43f5e', 'stroke-width': 1 }));
      g.appendChild(svgText(cx, y + 34, 'A0', { 'text-anchor': 'middle', fill: '#fb7185', 'font-size': 20, 'font-weight': 800, 'font-family': 'monospace' }));
      const leds = ['CPU', 'RAM', 'VGA', 'BOOT'];
      const ledColors = ['#22c55e', '#22c55e', '#22c55e', '#38bdf8'];
      for (let i = 0; i < 4; i++) {
        const ly = y + 54 + i * 7.5;
        g.appendChild(svgEl('circle', { cx: x + 14, cy: ly, r: 2.3, fill: ledColors[i] }));
        g.appendChild(svgText(x + 22, ly + 2.5, leds[i], { fill: '#94a3b8', 'font-size': 6.8, 'font-weight': 700 }));
      }
    } else if (kind === 'header_pins') {
      g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 3, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.4 }));
      const cols = Math.max(2, Math.round(w / 13));
      const rows = Math.max(2, Math.round(h / 15));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          g.appendChild(svgEl('rect', { x: x + 6 + c * ((w - 12) / cols), y: y + 6 + r * ((h - 12) / rows), width: 4.5, height: 4.5, fill: '#facc15' }));
        }
      }
    }

    if (hasHeatsink) {
      const hs = svgEl('g', { class: 'pcb-heatsink' });
      hs.appendChild(svgEl('rect', {
        x: x - 2, y: y - 2, width: w + 4, height: h + 4, rx: 7,
        fill: 'url(#heatsinkGrad)', stroke: '#94a3b8', 'stroke-width': 1.6,
        'stroke-dasharray': state.layers.xray ? '6 4' : 'none',
      }));
      for (let fy = y + 10; fy < y + h - 8; fy += 10) {
        hs.appendChild(svgEl('line', { x1: x + 6, y1: fy, x2: x + w - 6, y2: fy, stroke: 'rgba(255,255,255,0.12)', 'stroke-width': 1 }));
      }
      hs.appendChild(svgText(cx, cy + 4, heatsinkLabel || 'HEATSINK', {
        'text-anchor': 'middle', fill: '#e2e8f0', 'font-size': 10, 'font-weight': 800, 'letter-spacing': '0.1em',
      }));
      g.appendChild(hs);
    }

    if (state.layers.silkscreen && kind !== 'mounting_hole') {
      g.appendChild(svgText(x, y - 5, designator, {
        class: 'pcb-silk', fill: theme.silkscreen, 'font-size': 9.5, 'font-weight': 700, 'letter-spacing': '0.05em',
      }));
    }

    return g;
  }

  /* ======================== RENDER FULL 2D HARDWARE SVG ======================== */
  function renderBoardSvg(): void {
    const board = getActiveBoard();
    if (!board) return;
    const theme = PCB_THEMES[state.theme] || PCB_THEMES.emerald;
    const svg = el.pcbSvg;
    svg.innerHTML = '';
    svg.setAttribute('viewBox', `0 0 ${board.width} ${board.height}`);
    svg.classList.toggle('xray-on', state.layers.xray);

    const defs = svgEl('defs');
    defs.appendChild(svgEl('linearGradient', { id: 'heatsinkGrad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
      svgEl('stop', { offset: '0%', 'stop-color': '#334155', 'stop-opacity': '0.94' }),
      svgEl('stop', { offset: '50%', 'stop-color': '#1e293b', 'stop-opacity': '0.95' }),
      svgEl('stop', { offset: '100%', 'stop-color': '#0f172a', 'stop-opacity': '0.96' }),
    ]));
    defs.appendChild(svgEl('linearGradient', { id: 'siliconGrad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
      svgEl('stop', { offset: '0%', 'stop-color': '#0f172a' }),
      svgEl('stop', { offset: '45%', 'stop-color': '#1e293b' }),
      svgEl('stop', { offset: '100%', 'stop-color': '#0c4a6e' }),
    ]));
    svg.appendChild(defs);

    const world = svgEl('g', {
      id: 'pcbWorldGroup',
      transform: `translate(${state.pan.x}, ${state.pan.y}) scale(${state.pan.scale})`,
    });

    const pb = board.pcbBounds;
    world.appendChild(svgEl('rect', {
      x: pb.x, y: pb.y, width: pb.w, height: pb.h, rx: pb.rx || 14,
      fill: theme.boardFill, stroke: theme.boardEdge, 'stroke-width': 3,
    }));

    const gridGroup = svgEl('g', { opacity: 0.7 });
    for (let gx = pb.x + 40; gx < pb.x + pb.w; gx += 40) {
      gridGroup.appendChild(svgEl('line', { x1: gx, y1: pb.y, x2: gx, y2: pb.y + pb.h, stroke: theme.gridStroke, 'stroke-width': 0.8 }));
    }
    for (let gy = pb.y + 40; gy < pb.y + pb.h; gy += 40) {
      gridGroup.appendChild(svgEl('line', { x1: pb.x, y1: gy, x2: pb.x + pb.w, y2: gy, stroke: theme.gridStroke, 'stroke-width': 0.8 }));
    }
    world.appendChild(gridGroup);

    if (board.audioMoat) {
      world.appendChild(svgEl('path', {
        d: board.audioMoat, fill: 'none', stroke: '#f472b6', 'stroke-width': 2.2, 'stroke-dasharray': '7 4', opacity: 0.72,
      }));
    }

    const selectedCompConnectedTraces = state.selectedKind === 'component'
      ? getConnectedTraceIds(board, state.selectedId)
      : null;
    const selectedTrace = state.selectedKind === 'trace'
      ? getTraceById(board, state.selectedId)
      : null;

    const inAssembleMoboView = state.mode === 'assemble' && !state.assemble.inspectPartId;
    const moboSlots = inAssembleMoboView ? getMotherboardSlots(board) : [];
    const slotIdsSet = new Set(moboSlots.map((s) => s.componentId));

    {
      const tracesG = svgEl('g', { id: 'layerTraces' });
      for (const tr of board.traces) {
        const color = getBusColor(tr.busType);
        let isHighlighted = false;
        let isDimmed = false;

        if (state.selectedKind === 'trace') {
          isHighlighted = tr.id === state.selectedId;
          isDimmed = !isHighlighted;
        } else if (state.selectedKind === 'component' && selectedCompConnectedTraces) {
          isHighlighted = selectedCompConnectedTraces.has(tr.id);
          isDimmed = !isHighlighted;
        }

        const tg = svgEl('g', {
          class: `pcb-trace-group${isHighlighted ? ' is-selected' : ''}${isDimmed ? ' is-dimmed' : ''}`,
          'data-trace-id': tr.id,
          style: `color: ${color}`,
        });

        for (const d of tr.paths) {
          tg.appendChild(svgEl('path', {
            d, fill: 'none', stroke: 'transparent',
            'stroke-width': Math.max(10, tr.width + 6), 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
          }));
          tg.appendChild(svgEl('path', {
            d, fill: 'none', stroke: color,
            'stroke-width': isHighlighted ? tr.width + 1.1 : tr.width,
            'stroke-linecap': 'round', 'stroke-linejoin': 'round',
            opacity: isHighlighted ? 1 : 0.86,
          }));
          if (state.layers.flow && !isDimmed) {
            tg.appendChild(svgEl('path', {
              d, class: 'pcb-trace-pulse', stroke: '#ffffff',
              'stroke-width': Math.max(1.2, tr.width * 0.62),
              opacity: isHighlighted ? 0.95 : 0.55,
            }));
          }
        }

        if (state.layers.vias && Array.isArray(tr.vias)) {
          for (const [vx, vy] of tr.vias) {
            tg.appendChild(svgEl('circle', { cx: vx, cy: vy, r: 3.1, fill: '#eab308', stroke: '#090d16', 'stroke-width': 0.8 }));
            tg.appendChild(svgEl('circle', { cx: vx, cy: vy, r: 1.3, fill: '#05080e' }));
          }
        }

        tracesG.appendChild(tg);
      }
      world.appendChild(tracesG);
    }

    {
      const compsG = svgEl('g', { id: 'layerComponents' });
      for (const comp of board.components) {
        const isSlotTarget = inAssembleMoboView && slotIdsSet.has(comp.id);
        const compNode = drawComponentGraphic(comp, theme, isSlotTarget);
        let isHighlighted = false;
        let isDimmed = false;

        if (inAssembleMoboView && state.assemble.activeSlotId) {
          isHighlighted = comp.id === state.assemble.activeSlotId;
        } else if (state.selectedKind === 'component') {
          isHighlighted = comp.id === state.selectedId;
          if (!isHighlighted) {
            const linked = board.traces.some(
              (tr) => (tr.from === state.selectedId && tr.to === comp.id) || (tr.to === state.selectedId && tr.from === comp.id)
            );
            isDimmed = !linked;
          }
        } else if (state.selectedKind === 'trace' && selectedTrace) {
          isHighlighted = comp.id === selectedTrace.from || comp.id === selectedTrace.to;
          isDimmed = !isHighlighted;
        }

        if (isHighlighted) compNode.classList.add('is-selected');
        if (isDimmed) compNode.classList.add('is-dimmed');
        compsG.appendChild(compNode);
      }
      world.appendChild(compsG);
    }

    if (state.layers.silkscreen) {
      world.appendChild(svgText(pb.x + pb.w - 18, pb.y + pb.h - 14, `${board.name} • ${board.layers}`, {
        'text-anchor': 'end', fill: theme.silkscreen, opacity: 0.72,
        'font-size': 11, 'font-weight': 800, 'letter-spacing': '0.1em',
      }));
    }

    if (inAssembleMoboView) {
      const overlayG = svgEl('g', { id: 'assembleOverlayLayer', 'pointer-events': 'none' });

      for (const slot of moboSlots) {
        const targetComp = getComponentById(board, slot.componentId);
        if (!targetComp) continue;

        const accentColor = ROLE_COLORS[slot.role];
        const partId = state.assemble.slots[slot.componentId] || '';
        const partObj = getBoardById(partId);
        const isActive = state.assemble.activeSlotId === slot.componentId;

        if (isActive) {
          overlayG.appendChild(svgEl('rect', {
            x: targetComp.x - 5,
            y: targetComp.y - 5,
            width: targetComp.w + 10,
            height: targetComp.h + 10,
            rx: 8,
            fill: 'rgba(52, 211, 153, 0.08)',
            stroke: '#34d399',
            'stroke-width': 2.5,
            'stroke-dasharray': '7 4',
          }));
        }

        const shortTag = slot.role.toUpperCase();
        let badgeName = partObj ? partObj.name.split('(')[0].trim() : `+ ${slot.designator} (${shortTag})`;
        if (partObj) {
          if (slot.role === 'ram' && partObj.ramCapacityGb) {
            badgeName = `${partObj.ramCapacityGb}GB ${partObj.name.split('-')[0].trim()}`;
          } else if (slot.role === 'nvme' && partObj.storageCapacityGb) {
            const capStr = partObj.storageCapacityGb >= 1000 ? `${partObj.storageCapacityGb / 1000}TB` : `${partObj.storageCapacityGb}GB`;
            badgeName = `${capStr} ${partObj.name.split(' ')[0]}`;
          }
        }
        const label = partObj ? `${shortTag}: ${badgeName}` : badgeName;
        const isVerticalNarrow = targetComp.h > targetComp.w * 2.2 && targetComp.w < 46;

        if (isVerticalNarrow) {
          // Vertical DIMM sticks: compact vertical tag centered along the slot
          const badgeW = 92;
          const badgeH = 19;
          const cx = targetComp.x + targetComp.w / 2;
          const cy = targetComp.y + targetComp.h / 2;
          const badgeGroup = svgEl('g', {
            transform: `translate(${cx}, ${cy}) rotate(-90)`,
          });
          badgeGroup.appendChild(svgEl('rect', {
            x: -badgeW / 2, y: -badgeH / 2, width: badgeW, height: badgeH, rx: 5,
            fill: partObj ? 'rgba(6, 12, 24, 0.92)' : 'rgba(15, 23, 42, 0.85)',
            stroke: isActive ? '#34d399' : accentColor,
            'stroke-width': isActive ? 1.8 : 1.3,
            'stroke-dasharray': partObj ? 'none' : '4 2',
          }));
          const shortName = partObj
            ? (partObj.ramCapacityGb ? `${partObj.ramCapacityGb}GB ${partObj.name.split('-')[0]}` : partObj.name.split(' ')[0])
            : `Add ${slot.designator}`;
          badgeGroup.appendChild(svgText(0, 3.5, `${shortTag}: ${shortName}`, {
            'text-anchor': 'middle', fill: partObj ? '#f8fafc' : '#94a3b8', 'font-size': 8.2, 'font-weight': 800,
          }));
          overlayG.appendChild(badgeGroup);
        } else {
          const bw = Math.min(Math.max(118, label.length * 5.9 + 16), 245);
          const bh = 21;
          const bx = Math.max(pb.x + 8, Math.min(pb.x + pb.w - bw - 8, targetComp.x + targetComp.w / 2 - bw / 2));
          const by = Math.max(pb.y + 8, Math.min(pb.y + pb.h - bh - 8, targetComp.y + targetComp.h / 2 - bh / 2));
          overlayG.appendChild(svgEl('rect', {
            x: bx, y: by, width: bw, height: bh, rx: 6,
            fill: partObj ? 'rgba(6, 12, 24, 0.92)' : 'rgba(15, 23, 42, 0.84)',
            stroke: isActive ? '#34d399' : accentColor,
            'stroke-width': isActive ? 2 : 1.4,
            'stroke-dasharray': partObj ? 'none' : '4 3',
          }));
          overlayG.appendChild(svgText(bx + bw / 2, by + 14, label, {
            'text-anchor': 'middle',
            fill: partObj ? '#f8fafc' : '#cbd5e1',
            'font-size': 9.2,
            'font-weight': 800,
          }));
        }
      }

      world.appendChild(overlayG);
    }

    svg.appendChild(world);
    bindBoardSvgEvents();
  }

  function applyTransformOnly(): void {
    const world = document.getElementById('pcbWorldGroup');
    if (world) {
      world.setAttribute('transform', `translate(${state.pan.x}, ${state.pan.y}) scale(${state.pan.scale})`);
    }
    el.zoomReadout.textContent = `${Math.round(state.pan.scale * 100)}%`;
  }

  function fitBoardToView(): void {
    state.pan = { x: 0, y: 0, scale: 1 };
    applyTransformOnly();
  }

  function zoomAt(factor: number, clientX?: number, clientY?: number): void {
    const board = getActiveBoard();
    if (!board) return;
    const rect = el.pcbSvg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const scaleFit = Math.min(rect.width / board.width, rect.height / board.height);
    const renderW = board.width * scaleFit;
    const renderH = board.height * scaleFit;
    const offsetX = (rect.width - renderW) / 2;
    const offsetY = (rect.height - renderH) / 2;

    const px = clientX !== undefined ? (clientX - rect.left - offsetX) / scaleFit : board.width / 2;
    const py = clientY !== undefined ? (clientY - rect.top - offsetY) / scaleFit : board.height / 2;

    const nextScale = Math.min(5.5, Math.max(0.55, state.pan.scale * factor));
    const ratio = nextScale / state.pan.scale;
    state.pan.x = px - (px - state.pan.x) * ratio;
    state.pan.y = py - (py - state.pan.y) * ratio;
    state.pan.scale = nextScale;
    applyTransformOnly();
  }

  function focusComponent(comp: PcbComponent | null): void {
    const board = getActiveBoard();
    if (!board || !comp) return;
    const cx = comp.x + comp.w / 2;
    const cy = comp.y + comp.h / 2;
    const targetScale = Math.max(1.35, state.pan.scale);
    state.pan.scale = targetScale;
    state.pan.x = board.width / 2 - cx * targetScale;
    state.pan.y = board.height / 2 - cy * targetScale;
    applyTransformOnly();
  }

  /* ======================== TOOLTIP & FLOATING SLOT PICKER ======================== */
  function showTooltip(title: string, sub: string, clientX: number, clientY: number): void {
    const tip = el.pcbTooltip;
    const vpRect = el.pcbStage.getBoundingClientRect();
    tip.innerHTML = `<strong>${escapeHtml(title)}</strong><span>${escapeHtml(sub)}</span>`;
    tip.hidden = false;
    const left = Math.min(vpRect.width - 270, Math.max(10, clientX - vpRect.left + 14));
    const top = Math.min(vpRect.height - 64, Math.max(10, clientY - vpRect.top + 14));
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  }

  function hideTooltip(): void {
    el.pcbTooltip.hidden = true;
  }

  function hideSlotQuickPicker(): void {
    el.slotQuickPicker.hidden = true;
  }

  function openSlotQuickPicker(slot: SlotDescriptor, clientX: number, clientY: number): void {
    const picker = el.slotQuickPicker;
    const vpRect = el.pcbStage.getBoundingClientRect();
    const currentId = state.assemble.slots[slot.componentId] || '';
    const optionBoards = slot.options.map((id) => getBoardById(id)).filter((b): b is HardwareBoard => Boolean(b));

    picker.innerHTML = `
      <div class="sqp-head">
        <div>
          <div class="sqp-role">${escapeHtml(ROLE_TITLES[slot.role])} • ${escapeHtml(slot.designator)}</div>
          <div class="sqp-title">${escapeHtml(slot.label)}</div>
          <div class="sqp-compat">Compatible: ${escapeHtml(slot.compatLabel)}</div>
        </div>
        <button class="sqp-close" data-sqp-close="1" title="Close">✕</button>
      </div>
      <div class="sqp-options">
        ${slot.allowEmpty ? `
          <button class="sqp-opt-btn${currentId === '' ? ' active' : ''}" data-sqp-pick="">
            <div>
              <strong>— Empty / Unpopulated —</strong>
              <span class="sqp-opt-sub">Leave this slot unpopulated</span>
            </div>
            <small>${currentId === '' ? 'Active' : 'Clear'}</small>
          </button>
        ` : ''}
        ${optionBoards.map((part) => {
          const capDetail = part.ramCapacityGb
            ? ` • ${formatRamCapacity(part.ramCapacityGb)}`
            : part.storageCapacityGb
              ? ` • ${formatStorageCapacity(part.storageCapacityGb)}`
              : '';
          return `
          <button class="sqp-opt-btn${part.id === currentId ? ' active' : ''}" data-sqp-pick="${escapeHtml(part.id)}">
            <div>
              <strong>${escapeHtml(part.name)}</strong>
              <span class="sqp-opt-sub">${escapeHtml(part.tdpPower)}${escapeHtml(capDetail)} • ${escapeHtml(part.peakBandwidth)}</span>
            </div>
            <small>${part.id === currentId ? 'Mounted' : 'Mount'}</small>
          </button>
        `;
        }).join('')}
        ${currentId ? `
          <button class="sqp-opt-btn" data-sqp-inspect="${escapeHtml(currentId)}">
            <div>
              <strong>Inspect 2D Circuits of Mounted Part</strong>
              <span class="sqp-opt-sub">Open full 2D PCB diagram for this component</span>
            </div>
            <small>2D →</small>
          </button>
        ` : ''}
      </div>
    `;

    picker.hidden = false;
    const left = Math.min(Math.max(12, vpRect.width - 324), Math.max(12, clientX - vpRect.left + 14));
    const top = Math.min(Math.max(12, vpRect.height - 290), Math.max(12, clientY - vpRect.top + 14));
    picker.style.left = `${left}px`;
    picker.style.top = `${top}px`;

    picker.querySelector('[data-sqp-close]')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      hideSlotQuickPicker();
    });

    picker.querySelectorAll('[data-sqp-pick]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const picked = btn.getAttribute('data-sqp-pick') ?? '';
        state.assemble.slots[slot.componentId] = picked;
        hideSlotQuickPicker();
        syncBoardUI();
      });
    });

    picker.querySelectorAll('[data-sqp-inspect]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const partId = btn.getAttribute('data-sqp-inspect');
        if (partId) {
          state.assemble.inspectPartId = partId;
          hideSlotQuickPicker();
          fitBoardToView();
          syncBoardUI();
        }
      });
    });
  }

  function bindBoardSvgEvents(): void {
    const board = getActiveBoard();
    if (!board) return;
    const inAssembleMoboView = state.mode === 'assemble' && !state.assemble.inspectPartId;

    el.pcbSvg.querySelectorAll('[data-comp-id]').forEach((node) => {
      const id = node.getAttribute('data-comp-id');
      const comp = getComponentById(board, id);
      if (!comp || !id) return;
      const slot = inAssembleMoboView ? findSlotByComponentId(board, id) : null;

      node.addEventListener('click', (ev) => {
        if (state.dragMoved) return;
        const mouseEv = ev as MouseEvent;
        mouseEv.stopPropagation();
        if (slot) {
          state.assemble.activeSlotId = slot.componentId;
          state.selectedKind = null;
          state.selectedId = null;
          el.workspace.classList.remove('hide-right');
          renderBoardSvg();
          renderInspector();
          openSlotQuickPicker(slot, mouseEv.clientX, mouseEv.clientY);
          return;
        }
        hideSlotQuickPicker();
        selectItem('component', id);
      });

      node.addEventListener('mousemove', (ev) => {
        const mouseEv = ev as MouseEvent;
        if (slot) {
          const mounted = getBoardById(state.assemble.slots[slot.componentId]);
          const mountedText = mounted ? `Mounted: ${mounted.name}` : 'Empty — Click slot to choose compatible part';
          showTooltip(`${comp.designator} • ${comp.name}`, `${ROLE_TITLES[slot.role]} • ${mountedText}`, mouseEv.clientX, mouseEv.clientY);
        } else {
          showTooltip(`${comp.designator} • ${comp.name}`, `${comp.voltage} • ${comp.bandwidth}`, mouseEv.clientX, mouseEv.clientY);
        }
      });

      node.addEventListener('mouseleave', hideTooltip);
    });

    el.pcbSvg.querySelectorAll('[data-trace-id]').forEach((node) => {
      const id = node.getAttribute('data-trace-id');
      const tr = getTraceById(board, id);
      if (!tr || !id) return;
      node.addEventListener('click', (ev) => {
        if (state.dragMoved) return;
        ev.stopPropagation();
        hideSlotQuickPicker();
        selectItem('trace', id);
      });
      node.addEventListener('mousemove', (ev) => {
        const mouseEv = ev as MouseEvent;
        showTooltip(`${tr.name}`, `${tr.signalLabel} • ${tr.bandwidth} • ${tr.impedance}`, mouseEv.clientX, mouseEv.clientY);
      });
      node.addEventListener('mouseleave', hideTooltip);
    });
  }

  /* ======================== SELECTION & INSPECTOR ======================== */
  function selectItem(kind: 'component' | 'trace', id: string | null, shouldFocus = false): void {
    if (!id) return;
    state.selectedKind = kind;
    state.selectedId = id;
    if (shouldFocus && kind === 'component') {
      focusComponent(getComponentById(getActiveBoard(), id));
    }
    renderBoardSvg();
    renderInspector();
  }

  function clearSelection(): void {
    state.selectedKind = null;
    state.selectedId = null;
    state.assemble.activeSlotId = null;
    hideSlotQuickPicker();
    renderBoardSvg();
    renderInspector();
  }

  function renderSlotGroupSection(
    mobo: HardwareBoard,
    slots: SlotDescriptor[],
    role: SlotRole,
    heading: string,
  ): string {
    if (!slots.length) return '';
    const compatLabel = slots[0].compatLabel;
    const isAnyActive = slots.some((s) => s.componentId === state.assemble.activeSlotId);

    return `
      <div class="asm-step${isAnyActive ? ' is-active-slot' : ''}">
        <div class="asm-step-head">
          <span class="asm-step-title">${escapeHtml(heading)} (${slots.length})</span>
          <span class="asm-compat-tag">${escapeHtml(compatLabel)}</span>
        </div>
        <div class="asm-slot-list">
          ${slots.map((slot) => {
            const selectedPartId = state.assemble.slots[slot.componentId] || '';
            const optionBoards = slot.options
              .map((id) => getBoardById(id))
              .filter((b): b is HardwareBoard => Boolean(b));
            const isSlotActive = state.assemble.activeSlotId === slot.componentId;
            const hasPhysicalComp = Boolean(getComponentById(mobo, slot.componentId));
            return `
              <div class="asm-slot-row${isSlotActive ? ' is-active-slot' : ''}" data-asm-slot-card="${escapeHtml(slot.componentId)}">
                <div class="asm-slot-label-row">
                  <span><strong>${escapeHtml(slot.designator)}</strong> — ${escapeHtml(slot.label)}</span>
                  ${hasPhysicalComp ? `<button class="asm-focus-btn" data-asm-focus="${escapeHtml(slot.componentId)}" title="Focus slot on 2D board">Slot</button>` : ''}
                </div>
                <div class="asm-select-row">
                  <select class="asm-select" data-asm-slot-select="${escapeHtml(slot.componentId)}" aria-label="${escapeHtml(slot.label)}">
                    ${slot.allowEmpty ? `<option value=""${selectedPartId === '' ? ' selected' : ''}>— Empty / Unpopulated —</option>` : ''}
                    ${optionBoards.map((part) => `
                      <option value="${escapeHtml(part.id)}"${part.id === selectedPartId ? ' selected' : ''}>
                        ${escapeHtml(formatPartChoiceLabel(part))}
                      </option>
                    `).join('')}
                  </select>
                  ${selectedPartId ? `<button class="asm-inspect-btn" data-asm-inspect="${escapeHtml(selectedPartId)}" title="Inspect 2D Circuits">2D</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderInspector(): void {
    const board = getActiveBoard();
    if (!board) return;
    el.clearSelectionBtn.hidden = !state.selectedId && !state.assemble.activeSlotId;

    if (state.selectedKind === 'component') {
      const comp = getComponentById(board, state.selectedId);
      if (!comp) return;
      const connected = board.traces.filter((t) => t.from === comp.id || t.to === comp.id);
      const detailEntries = Object.entries(comp.details || {});

      el.inspectorHost.innerHTML = `
        <div class="inspector-card">
          ${state.mode === 'assemble' ? `<button class="asm-back-btn" data-asm-back="1">← Back to Assemble Builder</button>` : ''}
          <div class="insp-badges">
            <span class="badge accent">${escapeHtml(comp.designator)}</span>
            <span class="badge">${escapeHtml(CATEGORY_LABELS[comp.category] || comp.category)}</span>
          </div>
          <h3 class="insp-title">${escapeHtml(comp.name)}</h3>
          <p class="insp-desc">${escapeHtml(comp.summary)}</p>
          <div class="stat-grid">
            <div class="stat-box"><span class="stat-label">Voltage / Rail</span><strong class="stat-val">${escapeHtml(comp.voltage)}</strong></div>
            <div class="stat-box"><span class="stat-label">Bandwidth / Spec</span><strong class="stat-val">${escapeHtml(comp.bandwidth)}</strong></div>
            <div class="stat-box"><span class="stat-label">Pins / Package</span><strong class="stat-val">${escapeHtml(comp.pins)}</strong></div>
            <div class="stat-box"><span class="stat-label">Coords (X, Y)</span><strong class="stat-val">${Math.round(comp.x)}, ${Math.round(comp.y)}</strong></div>
          </div>
          ${detailEntries.length ? `
            <div class="detail-section">
              <h3>Engineering Specs</h3>
              ${detailEntries.map(([k, v]) => `<div class="detail-row"><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`).join('')}
            </div>` : ''}
          <div class="detail-section">
            <h3>Connected Circuits (${connected.length})</h3>
            <div class="conn-list">
              ${connected.length ? connected.map((tr) => `
                <button class="conn-btn" data-jump-trace="${escapeHtml(tr.id)}">
                  <span>${escapeHtml(tr.name)}</span>
                  <small style="color:${getBusColor(tr.busType)}">${escapeHtml(tr.busType.toUpperCase())}</small>
                </button>`).join('') : '<p class="insp-desc">Mechanical / ground pad.</p>'}
            </div>
          </div>
        </div>
      `;

      el.inspectorHost.querySelector('[data-asm-back]')?.addEventListener('click', () => {
        state.selectedKind = null;
        state.selectedId = null;
        renderBoardSvg();
        renderInspector();
      });
      el.inspectorHost.querySelectorAll('[data-jump-trace]').forEach((btn) => {
        btn.addEventListener('click', () => selectItem('trace', btn.getAttribute('data-jump-trace')));
      });
      return;
    }

    if (state.selectedKind === 'trace') {
      const tr = getTraceById(board, state.selectedId);
      if (!tr) return;
      const srcComp = getComponentById(board, tr.from);
      const dstComp = getComponentById(board, tr.to);
      const color = getBusColor(tr.busType);

      el.inspectorHost.innerHTML = `
        <div class="inspector-card">
          ${state.mode === 'assemble' ? `<button class="asm-back-btn" data-asm-back="1">← Back to Assemble Builder</button>` : ''}
          <div class="insp-badges">
            <span class="badge" style="background:${color}22;color:${color};border:1px solid ${color}66">${escapeHtml(tr.busType.toUpperCase())} BUS</span>
            <span class="badge">${escapeHtml(tr.layer.toUpperCase())} LAYER</span>
          </div>
          <h3 class="insp-title">${escapeHtml(tr.name)}</h3>
          <p class="insp-desc">${escapeHtml(tr.description)}</p>
          <div class="stat-grid">
            <div class="stat-box"><span class="stat-label">Net / Signal</span><strong class="stat-val">${escapeHtml(tr.signalLabel)}</strong></div>
            <div class="stat-box"><span class="stat-label">Bandwidth</span><strong class="stat-val">${escapeHtml(tr.bandwidth)}</strong></div>
            <div class="stat-box"><span class="stat-label">Voltage</span><strong class="stat-val">${escapeHtml(tr.voltage)}</strong></div>
            <div class="stat-box"><span class="stat-label">Impedance</span><strong class="stat-val">${escapeHtml(tr.impedance)}</strong></div>
          </div>
          <div class="detail-section">
            <h3>Trace Endpoints (${tr.paths.length} routed lines • ${tr.vias.length} vias)</h3>
            <div class="conn-list">
              ${srcComp ? `<button class="conn-btn" data-jump-comp="${escapeHtml(srcComp.id)}"><span>From: ${escapeHtml(srcComp.designator)} — ${escapeHtml(srcComp.name)}</span><small>Focus →</small></button>` : ''}
              ${dstComp ? `<button class="conn-btn" data-jump-comp="${escapeHtml(dstComp.id)}"><span>To: ${escapeHtml(dstComp.designator)} — ${escapeHtml(dstComp.name)}</span><small>Focus →</small></button>` : ''}
            </div>
          </div>
        </div>
      `;

      el.inspectorHost.querySelector('[data-asm-back]')?.addEventListener('click', () => {
        state.selectedKind = null;
        state.selectedId = null;
        renderBoardSvg();
        renderInspector();
      });
      el.inspectorHost.querySelectorAll('[data-jump-comp]').forEach((btn) => {
        btn.addEventListener('click', () => selectItem('component', btn.getAttribute('data-jump-comp'), true));
      });
      return;
    }

    const tourComps = board.components.filter((c) => c.kind !== 'mounting_hole').slice(0, 6);
    const tourTraces = board.traces.slice(0, 4);

    if (state.mode === 'assemble') {
      const mobos = getMotherboards();
      const mobo = syncAssembleDefaults(state.assemble.moboId);
      if (!mobo) return;
      const slots = getMotherboardSlots(mobo);
      const totals = computeAssembleTotals(mobo, slots);
      const cpuSlots = slots.filter((s) => s.role === 'cpu');
      const ramSlots = slots.filter((s) => s.role === 'ram');
      const gpuSlots = slots.filter((s) => s.role === 'gpu');
      const nvmeSlots = slots.filter((s) => s.role === 'nvme');
      const inspectingPart = state.assemble.inspectPartId ? getBoardById(state.assemble.inspectPartId) : null;

      el.inspectorHost.innerHTML = `
        <div class="inspector-card">
          ${inspectingPart ? `<button class="asm-back-btn" data-asm-back-part="1">← Back to Assembled Motherboard</button>` : ''}
          <div class="insp-badges">
            <span class="badge accent">ASSEMBLE BUILDER</span>
            <span class="badge">${escapeHtml(board.platform === 'mobile' ? 'MOBILE' : 'PC')}</span>
            <span class="badge">${escapeHtml(board.formFactor)}</span>
          </div>
          <h3 class="insp-title">${escapeHtml(inspectingPart ? inspectingPart.name : mobo.name)}</h3>
          <p class="insp-desc">${escapeHtml(board.essentialSummary || board.subtitle)}</p>

          <div class="asm-totals-card" id="assembleTotalsCard">
            <div class="asm-totals-head">
              <h4>Combined Output &amp; Totals</h4>
              <span class="asm-psu-badge">${escapeHtml(totals.recommendedPsuLabel)}</span>
            </div>
            <div class="asm-totals-grid">
              <div class="asm-total-box">
                <span>Total Power Output</span>
                <strong>${totals.totalWatts.toLocaleString()} W</strong>
                <small>Board + ${totals.cpuCount} CPU + ${totals.gpuCount} GPU + I/O</small>
              </div>
              <div class="asm-total-box">
                <span>Total RAM Capacity</span>
                <strong>${escapeHtml(formatRamCapacity(totals.totalRamGb))}</strong>
                <small>${totals.ramSticks}/${totals.ramSlotsTotal} RAM Slots Populated</small>
              </div>
              <div class="asm-total-box">
                <span>Total Storage Capacity</span>
                <strong>${escapeHtml(formatStorageCapacity(totals.totalStorageGb))}</strong>
                <small>${totals.storageDrives}/${totals.storageSlotsTotal} NVMe / Storage Slots</small>
              </div>
              <div class="asm-total-box">
                <span>Compute Configuration</span>
                <strong>${totals.cpuCount}/${totals.cpuTotal} CPU • ${totals.gpuCount}/${totals.gpuTotal} GPU</strong>
                <small>${escapeHtml(mobo.peakBandwidth)}</small>
              </div>
            </div>
          </div>

          ${!inspectingPart ? `
            <div class="asm-hint-banner">
              Click any <strong>CPU socket</strong>, <strong>RAM slot</strong>, <strong>GPU PCIe slot</strong>, or <strong>NVMe slot</strong> directly on the 2D motherboard to pick a compatible module.
            </div>
          ` : ''}

          <div class="assemble-box">
            <div class="asm-step">
              <div class="asm-step-head">
                <span class="asm-step-title">Motherboard</span>
                <span class="asm-compat-tag">${escapeHtml(`${mobo.platform === 'mobile' ? 'Mobile' : 'PC'} • ${mobo.formFactor}`)}</span>
              </div>
              <div class="asm-select-row">
                <select class="asm-select" data-asm-mobo="1" aria-label="Select Motherboard">
                  ${mobos.map((m) => `
                    <option value="${escapeHtml(m.id)}"${m.id === mobo.id ? ' selected' : ''}>
                      [${m.platform === 'mobile' ? 'Mobile' : 'PC'}] ${escapeHtml(m.name)}
                    </option>
                  `).join('')}
                </select>
              </div>
            </div>

            ${renderSlotGroupSection(mobo, cpuSlots, 'cpu', 'CPU Sockets')}
            ${renderSlotGroupSection(mobo, ramSlots, 'ram', 'RAM Slots')}
            ${renderSlotGroupSection(mobo, gpuSlots, 'gpu', 'GPU / PCIe Slots')}
            ${renderSlotGroupSection(mobo, nvmeSlots, 'nvme', 'NVMe / Storage Slots')}
          </div>

          <div class="stat-grid">
            <div class="stat-box"><span class="stat-label">Power / TDP</span><strong class="stat-val">${escapeHtml(board.tdpPower || '—')}</strong></div>
            <div class="stat-box"><span class="stat-label">Peak Bandwidth</span><strong class="stat-val">${escapeHtml(board.peakBandwidth || '—')}</strong></div>
            <div class="stat-box"><span class="stat-label">Voltage Rails</span><strong class="stat-val">${escapeHtml(board.voltageRails || '—')}</strong></div>
            <div class="stat-box"><span class="stat-label">Layout Map</span><strong class="stat-val">${board.components.length} Parts • ${board.traces.length} Buses</strong></div>
          </div>

          <div class="detail-section">
            <h3>Components on Board</h3>
            <div class="quick-tour-grid">
              ${tourComps.map((c) => `
                <button class="conn-btn" data-tour-comp="${escapeHtml(c.id)}">
                  <span>${escapeHtml(c.designator)} — ${escapeHtml(c.name)}</span>
                  <small>Inspect</small>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      el.inspectorHost.querySelector('[data-asm-back-part]')?.addEventListener('click', () => {
        state.assemble.inspectPartId = null;
        state.selectedKind = null;
        state.selectedId = null;
        fitBoardToView();
        syncBoardUI();
      });

      el.inspectorHost.querySelector('[data-asm-mobo]')?.addEventListener('change', (ev) => {
        const target = ev.target as HTMLSelectElement;
        state.assemble.inspectPartId = null;
        state.assemble.activeSlotId = null;
        hideSlotQuickPicker();
        syncAssembleDefaults(target.value, true);
        state.selectedKind = null;
        state.selectedId = null;
        fitBoardToView();
        syncBoardUI();
      });

      el.inspectorHost.querySelectorAll('[data-asm-slot-select]').forEach((sel) => {
        sel.addEventListener('change', (ev) => {
          const slotId = sel.getAttribute('data-asm-slot-select');
          if (!slotId) return;
          const target = ev.target as HTMLSelectElement;
          state.assemble.slots[slotId] = target.value;
          state.assemble.activeSlotId = slotId;
          hideSlotQuickPicker();
          syncBoardUI();
        });
      });

      el.inspectorHost.querySelectorAll('[data-asm-focus]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const slotId = btn.getAttribute('data-asm-focus');
          if (!slotId) return;
          state.assemble.inspectPartId = null;
          state.assemble.activeSlotId = slotId;
          state.selectedKind = null;
          state.selectedId = null;
          renderBoardSvg();
          focusComponent(getComponentById(mobo, slotId));
          renderInspector();
        });
      });

      el.inspectorHost.querySelectorAll('[data-asm-inspect]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.assemble.inspectPartId = btn.getAttribute('data-asm-inspect');
          state.selectedKind = null;
          state.selectedId = null;
          hideSlotQuickPicker();
          fitBoardToView();
          syncBoardUI();
        });
      });

      el.inspectorHost.querySelectorAll('[data-tour-comp]').forEach((btn) => {
        btn.addEventListener('click', () => selectItem('component', btn.getAttribute('data-tour-comp'), true));
      });
      return;
    }

    el.inspectorHost.innerHTML = `
      <div class="inspector-card">
        <div class="insp-badges">
          <span class="badge accent">${escapeHtml(board.platform === 'mobile' ? 'MOBILE DEVICE' : 'PC COMPONENT')}</span>
          <span class="badge">${escapeHtml(board.boardTypeLabel)}</span>
          <span class="badge">${escapeHtml(board.formFactor)}</span>
        </div>
        <h3 class="insp-title">${escapeHtml(board.name)}</h3>
        <p class="insp-desc">${escapeHtml(board.essentialSummary || board.subtitle)}</p>
        <div class="stat-grid">
          <div class="stat-box"><span class="stat-label">Power / TDP</span><strong class="stat-val">${escapeHtml(board.tdpPower || '—')}${board.tdpWatts ? ` (${board.tdpWatts}W)` : ''}</strong></div>
          ${board.ramCapacityGb ? `<div class="stat-box"><span class="stat-label">RAM Capacity</span><strong class="stat-val">${escapeHtml(formatRamCapacity(board.ramCapacityGb))}</strong></div>` : ''}
          ${board.storageCapacityGb ? `<div class="stat-box"><span class="stat-label">Storage Capacity</span><strong class="stat-val">${escapeHtml(formatStorageCapacity(board.storageCapacityGb))}</strong></div>` : ''}
          <div class="stat-box"><span class="stat-label">Peak Bandwidth</span><strong class="stat-val">${escapeHtml(board.peakBandwidth || '—')}</strong></div>
          <div class="stat-box"><span class="stat-label">Voltage Rails</span><strong class="stat-val">${escapeHtml(board.voltageRails || '—')}</strong></div>
          <div class="stat-box"><span class="stat-label">Socket / Interface</span><strong class="stat-val">${escapeHtml(board.socket)}</strong></div>
          <div class="stat-box"><span class="stat-label">Architecture</span><strong class="stat-val">${escapeHtml(board.chipset)}</strong></div>
          <div class="stat-box"><span class="stat-label">Layout Map</span><strong class="stat-val">${board.components.length} Parts • ${board.traces.length} Buses</strong></div>
        </div>
        <div class="detail-section">
          <h3>Components on Board</h3>
          <div class="quick-tour-grid">
            ${tourComps.map((c) => `
              <button class="conn-btn" data-tour-comp="${escapeHtml(c.id)}">
                <span>${escapeHtml(c.designator)} — ${escapeHtml(c.name)}</span>
                <small>Inspect</small>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="detail-section">
          <h3>Key Circuit Buses</h3>
          <div class="quick-tour-grid">
            ${tourTraces.map((tr) => `
              <button class="conn-btn" data-tour-trace="${escapeHtml(tr.id)}">
                <span>${escapeHtml(tr.name)}</span>
                <small style="color:${getBusColor(tr.busType)}">${escapeHtml(tr.busType.toUpperCase())}</small>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    el.inspectorHost.querySelectorAll('[data-tour-comp]').forEach((btn) => {
      btn.addEventListener('click', () => selectItem('component', btn.getAttribute('data-tour-comp'), true));
    });
    el.inspectorHost.querySelectorAll('[data-tour-trace]').forEach((btn) => {
      btn.addEventListener('click', () => selectItem('trace', btn.getAttribute('data-tour-trace')));
    });
  }

  /* ======================== PLATFORM & HARDWARE MENU ======================== */
  function getPlatformBoards(platformKey: Platform): HardwareBoard[] {
    return BOARDS.filter((b) => (b.platform || 'pc') === platformKey);
  }

  function updateStartMenuCounts(): void {
    const pcCount = getPlatformBoards('pc').length;
    const mobCount = getPlatformBoards('mobile').length;
    const moboCount = getMotherboards().length;
    el.pcBoardCount.textContent = `${pcCount} Models`;
    el.mobileBoardCount.textContent = `${mobCount} Models`;
    el.assembleMoboCount.textContent = `${moboCount} Motherboards`;
  }

  function selectPlatform(platformKey: Platform): void {
    state.mode = 'browse';
    state.assemble.inspectPartId = null;
    state.assemble.activeSlotId = null;
    hideSlotQuickPicker();
    state.platform = platformKey === 'mobile' ? 'mobile' : 'pc';
    const platformBoards = getPlatformBoards(state.platform);
    const sameType = platformBoards.filter((b) => b.boardType === state.boardType);
    const chosen = sameType.length ? sameType[0] : platformBoards[0];
    if (chosen) {
      state.boardType = chosen.boardType;
      state.boardId = chosen.id;
    }
    state.selectedKind = null;
    state.selectedId = null;
    el.startMenuOverlay.hidden = true;
    fitBoardToView();
    syncBoardUI();
  }

  function enterAssembleMode(): void {
    state.mode = 'assemble';
    state.assemble.inspectPartId = null;
    state.assemble.activeSlotId = null;
    hideSlotQuickPicker();
    syncAssembleDefaults(state.assemble.moboId);
    state.selectedKind = null;
    state.selectedId = null;
    el.startMenuOverlay.hidden = true;
    el.workspace.classList.remove('hide-right');
    fitBoardToView();
    syncBoardUI();
  }

  function renderHardwareMenu(): void {
    el.platformPillLabel.textContent = state.platform === 'mobile' ? '📱 Mobile Devices' : '🖥 PC Components';
    el.topAssembleBtn.classList.toggle('active', state.mode === 'assemble');
    el.hardwareMenu.hidden = state.mode === 'assemble';
    if (state.mode === 'assemble') return;

    const platformBoards = getPlatformBoards(state.platform);

    el.boardTypeTabs.innerHTML = HARDWARE_TYPES.map((ht) => `
      <button class="board-tab-btn${ht.key === state.boardType ? ' active' : ''}" data-board-type="${ht.key}">
        ${escapeHtml(ht.label)}
      </button>
    `).join('');

    el.boardTypeTabs.querySelectorAll('[data-board-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextType = btn.getAttribute('data-board-type') as BoardType | null;
        if (!nextType || nextType === state.boardType) return;
        state.boardType = nextType;
        const models = platformBoards.filter((b) => b.boardType === nextType);
        if (models.length) {
          state.boardId = models[0].id;
        }
        state.selectedKind = null;
        state.selectedId = null;
        fitBoardToView();
        syncBoardUI();
      });
    });

    const modelsForType = platformBoards.filter((b) => b.boardType === state.boardType);
    el.boardModelSelect.innerHTML = modelsForType.map((b) => `
      <option value="${escapeHtml(b.id)}"${b.id === state.boardId ? ' selected' : ''}>
        ${escapeHtml(b.name)}
      </option>
    `).join('');
  }

  function syncBoardUI(): void {
    const board = getActiveBoard();
    if (!board) return;
    state.platform = board.platform || 'pc';
    state.boardType = board.boardType;
    el.overlayType.textContent = state.mode === 'assemble'
      ? `ASSEMBLE • ${board.boardTypeLabel || board.boardType.toUpperCase()}`
      : `${state.platform === 'mobile' ? 'MOBILE' : 'PC'} • ${board.boardTypeLabel || board.boardType.toUpperCase()}`;
    el.overlayFormFactor.textContent = board.formFactor;
    el.overlayLayers.textContent = board.layers;
    el.overlayTitle.textContent = board.name;
    if (state.mode === 'assemble' && !state.assemble.inspectPartId) {
      const slots = getMotherboardSlots(board);
      const totals = computeAssembleTotals(board, slots);
      el.overlaySubtitle.textContent =
        `${totals.totalWatts}W Combined • ${formatRamCapacity(totals.totalRamGb)} RAM • ${formatStorageCapacity(totals.totalStorageGb)} Storage`;
    } else if (board.ramCapacityGb) {
      el.overlaySubtitle.textContent = `${board.subtitle} • ${formatRamCapacity(board.ramCapacityGb)}`;
    } else if (board.storageCapacityGb) {
      el.overlaySubtitle.textContent = `${board.subtitle} • ${formatStorageCapacity(board.storageCapacityGb)}`;
    } else {
      el.overlaySubtitle.textContent = board.subtitle;
    }
    renderHardwareMenu();
    renderBoardSvg();
    renderInspector();
  }

  /* ======================== CONTROLS & PAN/ZOOM ======================== */
  function bindControls(): void {
    updateStartMenuCounts();
    el.choosePcBtn.addEventListener('click', () => selectPlatform('pc'));
    el.chooseMobileBtn.addEventListener('click', () => selectPlatform('mobile'));
    el.openAssembleBtn.addEventListener('click', () => enterAssembleMode());
    el.topAssembleBtn.addEventListener('click', () => {
      if (state.mode === 'assemble') {
        selectPlatform(state.platform);
      } else {
        enterAssembleMode();
      }
    });
    el.platformSwitchBtn.addEventListener('click', () => {
      updateStartMenuCounts();
      hideSlotQuickPicker();
      el.startMenuOverlay.hidden = false;
    });

    el.toggleSpecsBtn.addEventListener('click', () => el.workspace.classList.toggle('hide-right'));

    el.boardModelSelect.addEventListener('change', (ev) => {
      const target = ev.target as HTMLSelectElement;
      state.boardId = target.value;
      state.selectedKind = null;
      state.selectedId = null;
      fitBoardToView();
      syncBoardUI();
    });

    el.zoomInBtn.addEventListener('click', () => zoomAt(1.22));
    el.zoomOutBtn.addEventListener('click', () => zoomAt(1 / 1.22));
    el.zoomFitBtn.addEventListener('click', fitBoardToView);
    el.clearSelectionBtn.addEventListener('click', clearSelection);

    const layerMap: Array<[HTMLButtonElement, keyof AppState['layers']]> = [
      [el.layerXrayBtn, 'xray'],
      [el.layerSilkBtn, 'silkscreen'],
      [el.layerViasBtn, 'vias'],
      [el.layerFlowBtn, 'flow'],
    ];

    for (const [btn, key] of layerMap) {
      btn.addEventListener('click', () => {
        state.layers[key] = !state.layers[key];
        btn.classList.toggle('active', state.layers[key]);
        renderBoardSvg();
      });
    }

    el.pcbThemeSelect.addEventListener('change', (ev) => {
      const target = ev.target as HTMLSelectElement;
      state.theme = target.value as ThemeKey;
      renderBoardSvg();
    });

    el.pcbStage.addEventListener('wheel', (ev) => {
      ev.preventDefault();
      zoomAt(ev.deltaY < 0 ? 1.14 : 1 / 1.14, ev.clientX, ev.clientY);
    }, { passive: false });

    el.pcbStage.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      state.dragging = true;
      state.dragMoved = false;
      state.dragStart = { x: ev.clientX, y: ev.clientY, panX: state.pan.x, panY: state.pan.y };
    });

    window.addEventListener('pointermove', (ev) => {
      if (!state.dragging) return;
      const board = getActiveBoard();
      if (!board) return;
      const rect = el.pcbSvg.getBoundingClientRect();
      const scaleFit = Math.min(rect.width / board.width, rect.height / board.height) || 1;
      const dx = ev.clientX - state.dragStart.x;
      const dy = ev.clientY - state.dragStart.y;
      if (Math.hypot(dx, dy) > 4) state.dragMoved = true;
      state.pan.x = state.dragStart.panX + dx / scaleFit;
      state.pan.y = state.dragStart.panY + dy / scaleFit;
      applyTransformOnly();
    });

    window.addEventListener('pointerup', () => {
      state.dragging = false;
      setTimeout(() => { state.dragMoved = false; }, 10);
    });

    el.pcbSvg.addEventListener('click', () => {
      if (!state.dragMoved) {
        hideSlotQuickPicker();
        if (state.selectedId || state.assemble.activeSlotId) {
          clearSelection();
        }
      }
    });

    window.addEventListener('keydown', (ev) => {
      if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === '+' || ev.key === '=') zoomAt(1.2);
      else if (ev.key === '-') zoomAt(1 / 1.2);
      else if (ev.key.toLowerCase() === 'f') fitBoardToView();
      else if (ev.key.toLowerCase() === 'x') el.layerXrayBtn.click();
      else if (ev.key === 'Escape') clearSelection();
    });
  }

  bindControls();
  syncBoardUI();
})();
