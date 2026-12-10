import type { HardwareBoard, PcbComponent, PcbTrace } from '../types';

export function makeComp(
  id: string,
  designator: string,
  name: string,
  category: string,
  kind: string,
  x: number,
  y: number,
  w: number,
  h: number,
  opts: Partial<PcbComponent> = {},
): PcbComponent {
  return {
    id,
    designator,
    name,
    category,
    kind,
    x,
    y,
    w,
    h,
    rotation: 0,
    voltage: opts.voltage || '3.3V',
    bandwidth: opts.bandwidth || '—',
    pins: opts.pins || 'SMT Package',
    summary: opts.summary || name,
    details: opts.details || {},
    hasHeatsink: opts.hasHeatsink || false,
    heatsinkLabel: opts.heatsinkLabel || '',
    meta: opts.meta || {},
  };
}

export function makeTrace(
  id: string,
  name: string,
  busType: string,
  from: string,
  to: string,
  paths: string[],
  opts: Partial<PcbTrace> = {},
): PcbTrace {
  return {
    id,
    name,
    busType,
    from,
    to,
    signalLabel: opts.signalLabel || busType.toUpperCase(),
    voltage: opts.voltage || '1.0V',
    bandwidth: opts.bandwidth || '—',
    impedance: opts.impedance || '85 Ω Diff',
    layer: opts.layer || 'top',
    width: opts.width || 1.8,
    paths,
    vias: opts.vias || [],
    description: opts.description || name,
  };
}

export function createNvme2280Board(cfg: {
  id: string;
  name: string;
  subtitle: string;
  essentialSummary: string;
  tdpPower: string;
  tdpWatts: number;
  storageCapacityGb: number;
  peakBandwidth: string;
  voltageRails: string;
  socket: string;
  chipset: string;
  controllerName: string;
  nandSpec: string;
  dramSpec: string;
  busBw: string;
}): HardwareBoard {
  const components: PcbComponent[] = [
    makeComp('mkey', 'M-KEY', `${cfg.socket} M-Key Edge Connector (75-Pin)`, 'pcie', 'pcie_fingers', 26, 118, 44, 184, {
      voltage: '3.3V / 0.8V Diff',
      bandwidth: cfg.busBw,
      pins: 'M.2 75-Pin M-Key Gold Fingers',
      summary: 'High-speed edge connector routing 4× PCIe TX/RX differential pairs, 100MHz REFCLK, and 3.3V host power.',
    }),
    makeComp('pmic', 'U_PMIC', 'Multi-Rail NVMe Power PMIC & Buck', 'power', 'vrm_bank', 108, 62, 110, 68, {
      voltage: '3.3V → 0.85V / 1.2V / 2.5V',
      bandwidth: cfg.tdpPower,
      pins: 'QFN-40 + 4× Micro-Inductors',
      summary: 'Steps down 3.3V M.2 slot supply into dedicated core rails for the NVMe controller, DRAM cache, and 3D NAND.',
      meta: { orientation: 'horizontal', phases: 4 },
    }),
    makeComp('ctrl', 'CTRL', cfg.controllerName, 'control', 'pch_chip', 120, 152, 130, 120, {
      voltage: '0.85V Core',
      bandwidth: cfg.peakBandwidth,
      pins: 'FCBGA Multi-Core ARM R8/Cortex',
      summary: '8-channel NVMe 2.0 SSD controller running LDPC ECC, wear-leveling, and PCIe host DMA queues.',
      hasHeatsink: true,
      heatsinkLabel: 'COPPER LABEL',
    }),
    makeComp('dram', 'DRAM', cfg.dramSpec, 'memory', 'dram_ic', 290, 62, 120, 74, {
      voltage: '1.1V LPDDR4',
      bandwidth: 'FTL Metadata Cache',
      pins: '200-Ball FBGA',
      summary: 'Low-latency DRAM buffer storing the Flash Translation Layer (L2P) mapping table.',
    }),
    makeComp('nand1', 'NAND1', `${cfg.nandSpec} Package A (Ch 0–3)`, 'storage', 'dram_bank', 290, 158, 178, 132, {
      voltage: '1.2V VCCQ / 2.5V VCC',
      bandwidth: '4× ONFI Toggle 5.0 Channels',
      pins: '152-Ball BGA (Stacked 16-Die)',
      summary: 'First quad-channel 3D TLC NAND package storing user blocks and parity stripes.',
    }),
    makeComp('nand2', 'NAND2', `${cfg.nandSpec} Package B (Ch 4–7)`, 'storage', 'dram_bank', 506, 158, 178, 132, {
      voltage: '1.2V VCCQ / 2.5V VCC',
      bandwidth: '4× ONFI Toggle 5.0 Channels',
      pins: '152-Ball BGA (Stacked 16-Die)',
      summary: 'Second quad-channel 3D TLC NAND package doubling parallel plane bandwidth.',
    }),
    makeComp('notch', 'MH1', '2280 Standoff Half-Moon Mount', 'chassis', 'mounting_hole', 724, 198, 28, 28, {
      voltage: 'GND Shield',
      bandwidth: 'Thermal + Mechanical Ground',
      pins: 'Plated Through-Hole',
      summary: 'Grounded M.2 2280 mounting screw pad anchoring thermal dissipation to the motherboard standoff.',
    }),
  ];

  const traces: PcbTrace[] = [
    makeTrace('tr_pcie', `Host ${cfg.socket} → NVMe Controller`, 'pcie', 'mkey', 'ctrl', [
      'M 70,178 L 120,178',
      'M 70,196 L 120,196',
      'M 70,214 L 120,214',
      'M 70,232 L 120,232',
    ], {
      signalLabel: 'PCIE_NVME_X4_DIFF',
      voltage: '0.8V Diff',
      bandwidth: cfg.busBw,
      impedance: '85 Ω Diff',
      vias: [[95, 178], [95, 232]],
      description: '4× matched differential PCIe TX/RX lanes carrying NVMe submission/completion queues.',
    }),
    makeTrace('tr_pwr', '3.3V Input → PMIC → Controller & NAND', 'power', 'mkey', 'pmic', [
      'M 52,118 L 52,92 L 108,92',
      'M 160,130 L 160,152',
    ], {
      signalLabel: '3V3_TO_CORE_BUCK',
      voltage: '3.3V / 0.85V',
      bandwidth: cfg.tdpPower,
      impedance: 'Low-Rds Plane',
      layer: 'power',
      width: 3.0,
      vias: [[108, 92], [160, 142]],
      description: 'Converts 3.3V edge supply into tightly regulated core and flash I/O voltages.',
    }),
    makeTrace('tr_dram', 'Controller ↔ DRAM FTL Cache Bus', 'memory', 'ctrl', 'dram', [
      'M 218,152 L 218,98 L 290,98',
      'M 232,152 L 232,114 L 290,114',
    ], {
      signalLabel: 'LPDDR4_FTL_CACHE',
      voltage: '1.1V',
      bandwidth: '12.8 GB/s',
      impedance: '40 Ω / 80 Ω',
      vias: [[256, 98]],
      description: 'Dedicated memory bus linking the controller to the logical-to-physical mapping table.',
    }),
    makeTrace('tr_nand_a', 'Controller → NAND1 (Toggle Ch 0–3)', 'storage', 'ctrl', 'nand1', [
      'M 250,188 L 290,188',
      'M 250,210 L 290,210',
      'M 250,232 L 290,232',
    ], {
      signalLabel: 'ONFI_TOGGLE_CH0_3',
      voltage: '1.2V VCCQ',
      bandwidth: 'Half Flash Array',
      impedance: '50 Ω Single-Ended + DQS',
      vias: [[270, 210]],
      description: 'High-speed ONFI Toggle NAND channels streaming pages in parallel across die planes.',
    }),
    makeTrace('tr_nand_b', 'Controller → NAND2 (Toggle Ch 4–7)', 'storage', 'ctrl', 'nand2', [
      'M 250,262 L 480,262 L 480,224 L 506,224',
      'M 250,276 L 492,276 L 492,246 L 506,246',
    ], {
      signalLabel: 'ONFI_TOGGLE_CH4_7',
      voltage: '1.2V VCCQ',
      bandwidth: 'Half Flash Array',
      impedance: '50 Ω Single-Ended + DQS',
      vias: [[480, 262], [492, 246]],
      description: 'Length-matched channels driving the outer 3D NAND package.',
    }),
  ];

  return {
    id: cfg.id,
    platform: 'pc',
    boardType: 'nvme',
    boardTypeLabel: 'NVMe SSD',
    name: cfg.name,
    subtitle: cfg.subtitle,
    essentialSummary: cfg.essentialSummary,
    tdpPower: cfg.tdpPower,
    tdpWatts: cfg.tdpWatts,
    storageCapacityGb: cfg.storageCapacityGb,
    peakBandwidth: cfg.peakBandwidth,
    voltageRails: cfg.voltageRails,
    formFactor: 'M.2 2280 (22 × 80 mm)',
    socket: cfg.socket,
    layers: '8-Layer Impedance PCB',
    chipset: cfg.chipset,
    width: 780,
    height: 360,
    pcbBounds: { x: 18, y: 24, w: 744, h: 312, rx: 10 },
    components,
    traces,
  };
}

export const EXTRA_BOARDS: HardwareBoard[] = [
  {
    id: 'epyc_9654_cpu',
    platform: 'pc',
    boardType: 'cpu',
    boardTypeLabel: 'CPU',
    name: 'EPYC 9654 Genoa 96C (SP5)',
    subtitle: '96-Core 12-CCD Dual-Socket Server Processor Package',
    essentialSummary:
      'Flagship SP5 server CPU pairing 12× TSMC 5nm Zen 4 CCDs around a central 6nm I/O Die with 12-channel DDR5 ECC memory and 128 PCIe 5.0 / CXL lanes.',
    tdpPower: '360W Default / 400W cTDP',
    peakBandwidth: '460.8 GB/s (12-Ch DDR5-4800 ECC)',
    voltageRails: '0.85–1.15V VDDCR_CPU / 1.1V VDDIO',
    formFactor: 'LGA 6096 Socket SP5 (72 × 75.4 mm)',
    socket: 'Socket SP5 / sTR5 Compatible',
    layers: '18-Layer ABF Server Substrate',
    chipset: '12× Zen 4 CCD + 1× cIOD',
    width: 820,
    height: 820,
    pcbBounds: { x: 18, y: 18, w: 784, h: 784, rx: 14 },
    components: [
      makeComp('sp5_pads_l', 'LGA_L', 'SP5 Left LGA Pads (Ch A–F DDR5)', 'memory', 'gold_pads', 40, 120, 64, 580, {
        voltage: '1.1V VDDQ',
        bandwidth: '230.4 GB/s (6-Ch DDR5)',
        pins: '3,048 Gold Contact Pads',
        summary: 'Left-bank LGA pads carrying 6 channels of DDR5 ECC RDIMM signals and VCore power.',
      }),
      makeComp('sp5_pads_r', 'LGA_R', 'SP5 Right LGA Pads (Ch G–L + xGMI)', 'memory', 'gold_pads', 716, 120, 64, 580, {
        voltage: '1.1V / 0.8V Diff',
        bandwidth: '230.4 GB/s + 2P xGMI',
        pins: '3,048 Gold Contact Pads',
        summary: 'Right-bank LGA pads driving 6 DDR5 channels plus dual-socket xGMI coherent links.',
      }),
      makeComp('ccd_west', 'CCD0-5', '6× Zen 4 Compute Chiplets (West Bank)', 'compute', 'silicon_block', 142, 136, 138, 548, {
        voltage: '0.92V VDDCR_CPU',
        bandwidth: '48 Cores / 192MB L3',
        pins: 'TSMC N5 Micro-Bumps',
        summary: 'Six 8-core Zen 4 compute dies delivering 48 server cores with unified 32MB L3 per CCD.',
      }),
      makeComp('ccd_east', 'CCD6-11', '6× Zen 4 Compute Chiplets (East Bank)', 'compute', 'silicon_block', 540, 136, 138, 548, {
        voltage: '0.92V VDDCR_CPU',
        bandwidth: '48 Cores / 192MB L3',
        pins: 'TSMC N5 Micro-Bumps',
        summary: 'Six mirror-bank Zen 4 compute dies totaling 96 cores and 384MB L3 across the SP5 package.',
      }),
      makeComp('sp5_iod', 'cIOD', '6nm Central Server I/O Die (12-Ch DDR5 + 128× PCIe 5.0)', 'io', 'gpu_die', 316, 180, 188, 460, {
        voltage: '0.88V VDDCR_SOC',
        bandwidth: '1.2 TB/s Infinity Fabric',
        pins: 'TSMC N6 Server IOD',
        summary: 'Orchestrates 12 DDR5 memory controllers, CXL 1.1+ / PCIe 5.0 root complexes, and 2P socket coherency.',
      }),
      makeComp('sp5_pcie', 'PCIE_SERDES', 'South 128-Lane PCIe 5.0 & xGMI Pad Array', 'pcie', 'gold_pads', 170, 718, 480, 56, {
        voltage: '0.8V Diff',
        bandwidth: '512 GB/s PCIe 5.0 + xGMI',
        pins: 'High-Speed SerDes Pads',
        summary: 'Feeds four x16 GPU slots and dual-socket NUMA interconnect.',
      }),
    ],
    traces: [
      makeTrace('sp5_if_w', 'Infinity Fabric GMI3: West CCDs ↔ cIOD', 'data', 'ccd_west', 'sp5_iod', [
        'M 280,240 L 316,240',
        'M 280,340 L 316,340',
        'M 280,440 L 316,440',
        'M 280,540 L 316,540',
      ], {
        signalLabel: 'GMI3_WIDE_COHERENT',
        bandwidth: '600+ GB/s',
        impedance: 'Substrate SerDes',
        description: 'Coherent Infinity Fabric links connecting West CCD chiplets into the central I/O die.',
      }),
      makeTrace('sp5_if_e', 'Infinity Fabric GMI3: East CCDs ↔ cIOD', 'data', 'ccd_east', 'sp5_iod', [
        'M 540,240 L 504,240',
        'M 540,340 L 504,340',
        'M 540,440 L 504,440',
        'M 540,540 L 504,540',
      ], {
        signalLabel: 'GMI3_WIDE_COHERENT',
        bandwidth: '600+ GB/s',
        impedance: 'Substrate SerDes',
        description: 'Coherent Infinity Fabric links connecting East CCD chiplets into the central I/O die.',
      }),
      makeTrace('sp5_ddr_l', 'cIOD → Left 6-Channel DDR5 ECC Bank', 'memory', 'sp5_iod', 'sp5_pads_l', [
        'M 316,198 L 104,198',
        'M 316,620 L 104,620',
      ], {
        signalLabel: 'DDR5_ECC_CH_A_F',
        voltage: '1.1V',
        bandwidth: '230.4 GB/s',
        impedance: '40 Ω / 80 Ω',
        vias: [[120, 198], [120, 620]],
        description: 'Six registered ECC DDR5 channels routed to the left SP5 pad field.',
      }),
      makeTrace('sp5_ddr_r', 'cIOD → Right 6-Channel DDR5 ECC Bank', 'memory', 'sp5_iod', 'sp5_pads_r', [
        'M 504,198 L 716,198',
        'M 504,620 L 716,620',
      ], {
        signalLabel: 'DDR5_ECC_CH_G_L',
        voltage: '1.1V',
        bandwidth: '230.4 GB/s',
        impedance: '40 Ω / 80 Ω',
        vias: [[696, 198], [696, 620]],
        description: 'Six registered ECC DDR5 channels routed to the right SP5 pad field.',
      }),
      makeTrace('sp5_pcie_tr', 'cIOD → 128× PCIe 5.0 & 2P xGMI South Pads', 'pcie', 'sp5_iod', 'sp5_pcie', [
        'M 370,640 L 370,718',
        'M 410,640 L 410,718',
        'M 450,640 L 450,718',
      ], {
        signalLabel: 'PCIE5_CXL_XGMI',
        voltage: '0.8V Diff',
        bandwidth: '512+ GB/s',
        vias: [[410, 684]],
        description: 'Routes 128 lanes of PCIe Gen5 and inter-socket xGMI links to the motherboard.',
      }),
    ],
  },
  {
    id: 'ryzen7_9800x3d_cpu',
    platform: 'pc',
    boardType: 'cpu',
    boardTypeLabel: 'CPU',
    name: 'Ryzen 7 9800X3D (AM5 3D V-Cache)',
    subtitle: '8-Core Zen 5 CCD + 2nd-Gen Under-Compute 64MB 3D V-Cache',
    essentialSummary:
      'High-clock AM5 gaming processor stacking 64MB 3D V-Cache beneath the 4nm Zen 5 compute die so core silicon sits directly against the IHS for cooler boosts.',
    tdpPower: '120W TDP / 162W PPT',
    peakBandwidth: '96+ GB/s Dual-Ch DDR5 + 96MB L3',
    voltageRails: '0.80–1.35V VDDCR / 1.15V VDDCR_SOC',
    formFactor: 'AM5 LGA 1718 (45 × 45 mm)',
    socket: 'AM5 (LGA 1718)',
    layers: '12-Layer Organic Substrate',
    chipset: '1× Zen 5 CCD + 64MB 3D V-Cache + IOD',
    width: 760,
    height: 760,
    pcbBounds: { x: 20, y: 20, w: 720, h: 720, rx: 14 },
    components: [
      makeComp('x3d_pads_l', 'LGA_L', 'Left AM5 LGA Contact Bank (DDR5 Ch A)', 'memory', 'gold_pads', 46, 120, 64, 520, {
        voltage: '1.1V VDDQ',
        bandwidth: '48+ GB/s DDR5',
        pins: '859 Gold LGA Lands',
        summary: 'Routes DDR5 Channel A memory traces and VCore rails into the AM5 motherboard socket.',
      }),
      makeComp('x3d_pads_r', 'LGA_R', 'Right AM5 LGA Contact Bank (DDR5 Ch B + PCIe)', 'memory', 'gold_pads', 650, 120, 64, 520, {
        voltage: '1.1V / 0.8V Diff',
        bandwidth: '48+ GB/s + PCIe 5.0',
        pins: '859 Gold LGA Lands',
        summary: 'Routes DDR5 Channel B plus 28 PCIe 5.0 lanes to GPU and M.2 NVMe.',
      }),
      makeComp('x3d_ccd', 'CCD0_X3D', 'Zen 5 8-Core CCD + 64MB Bottom 3D V-Cache', 'compute', 'silicon_block', 164, 150, 204, 240, {
        voltage: '0.95–1.32V VDDCR',
        bandwidth: '96MB Unified L3 Cache',
        pins: 'TSMC N4P + TSV Hybrid Bond',
        summary: 'Inverted 3D V-Cache topology places the 64MB SRAM die beneath the cores for maximum thermal headroom.',
      }),
      makeComp('x3d_iod', 'cIOD', '6nm I/O Die (Dual DDR5 IMC + 28× PCIe 5.0)', 'io', 'gpu_die', 164, 430, 420, 190, {
        voltage: '1.15V VDDCR_SOC',
        bandwidth: '28× PCIe 5.0 + USB4 PHY',
        pins: 'TSMC N6 I/O Die',
        summary: 'Integrates RDNA2 display GPU, dual-channel DDR5 memory controller, and 28 PCIe 5.0 lanes.',
      }),
      makeComp('x3d_caps', 'MLCC', 'Top-Side Decoupling Capacitor Array', 'power', 'vrm_bank', 406, 160, 178, 120, {
        voltage: '1.1V Decoupling',
        bandwidth: 'High-Frequency VCore Filter',
        pins: '24× Low-ESL MLCC',
        summary: 'Filters rapid transient load spikes on the Zen 5 core voltage plane.',
        meta: { orientation: 'horizontal', phases: 4 },
      }),
    ],
    traces: [
      makeTrace('x3d_gmi', 'GMI3 Fabric: Zen 5 X3D CCD ↔ cIOD', 'data', 'x3d_ccd', 'x3d_iod', [
        'M 230,390 L 230,430',
        'M 266,390 L 266,430',
        'M 302,390 L 302,430',
      ], {
        signalLabel: 'GMI3_X3D_LINK',
        bandwidth: '200+ GB/s',
        vias: [[266, 410]],
        description: 'Wide Infinity Fabric interconnect bridging the 3D V-Cache CCD to the memory/PCIe I/O die.',
      }),
      makeTrace('x3d_mem_l', 'cIOD → Left AM5 DDR5 Channel A Pads', 'memory', 'x3d_iod', 'x3d_pads_l', [
        'M 164,490 L 110,490',
        'M 164,530 L 110,530',
      ], {
        signalLabel: 'DDR5_CHA',
        voltage: '1.1V',
        bandwidth: '48+ GB/s',
        description: 'Matched DDR5 Channel A memory traces.',
      }),
      makeTrace('x3d_mem_r', 'cIOD → Right AM5 DDR5 Ch B & PCIe 5.0 Pads', 'pcie', 'x3d_iod', 'x3d_pads_r', [
        'M 584,490 L 650,490',
        'M 584,545 L 650,545',
      ], {
        signalLabel: 'DDR5_CHB_PCIE5',
        voltage: '0.8–1.1V',
        bandwidth: '128 GB/s PCIe + DDR5',
        description: 'Routes Channel B DRAM and direct CPU PCIe 5.0 lanes to GPU/M.2 slots.',
      }),
    ],
  },
  createNvme2280Board({
    id: 'pcie5_nvme_2280',
    name: 'PCIe 5.0 x4 2TB M.2 2280 NVMe SSD (Gen5)',
    subtitle: '14.5 GB/s Flagship NVMe 2.0 Solid State Drive PCB',
    essentialSummary:
      'Gen5 x4 M.2 2280 SSD combining a 6nm 8-channel controller, 2GB LPDDR4 DRAM cache, and 2TB of 232-layer 3D TLC NAND for 14.5 GB/s sequential reads.',
    tdpPower: '11.5W Peak Load',
    tdpWatts: 12,
    storageCapacityGb: 2000,
    peakBandwidth: '14.5 GB/s Read / 12.7 GB/s Write',
    voltageRails: '3.3V Input → 0.85V Core / 1.2V Flash',
    socket: 'M.2 M-Key PCIe 5.0 x4',
    chipset: 'Gen5 8-Ch Controller + 3D TLC NAND',
    controllerName: 'Gen5 8-Channel NVMe 2.0 Controller (6nm)',
    nandSpec: '232-Layer 2400MT/s 3D TLC NAND',
    dramSpec: 'LPDDR4-4266 2GB DRAM Cache',
    busBw: '15.8 GB/s PCIe 5.0 x4',
  }),
  createNvme2280Board({
    id: 'pcie4_nvme_2280',
    name: 'PCIe 4.0 x4 2TB M.2 2280 NVMe SSD (Gen4)',
    subtitle: '7.4 GB/s High-Efficiency NVMe 1.4/2.0 SSD PCB',
    essentialSummary:
      'Balanced 2TB PCIe Gen4 x4 M.2 2280 NVMe SSD delivering 7,450 MB/s read speed with a 7.5W thermal envelope ideal for desktops and laptops.',
    tdpPower: '7.5W Peak Load',
    tdpWatts: 8,
    storageCapacityGb: 2000,
    peakBandwidth: '7.45 GB/s Read / 6.9 GB/s Write',
    voltageRails: '3.3V Input → 0.85V Core / 1.2V Flash',
    socket: 'M.2 M-Key PCIe 4.0 x4',
    chipset: 'Gen4 8-Ch Controller + 3D TLC NAND',
    controllerName: 'Gen4 8-Channel NVMe Controller (12nm)',
    nandSpec: '176-Layer 1600MT/s 3D TLC NAND',
    dramSpec: 'DDR4 / LPDDR4 2GB DRAM Cache',
    busBw: '7.88 GB/s PCIe 4.0 x4',
  }),
  createNvme2280Board({
    id: 'pcie3_nvme_2280',
    name: 'PCIe 3.0 x4 1TB M.2 2280 NVMe SSD (Gen3)',
    subtitle: '3.5 GB/s Legacy-Compatible M.2 NVMe 1.3 Drive',
    essentialSummary:
      'Universal 1TB PCIe 3.0 x4 M.2 2280 SSD compatible with Z97/B550 motherboards as well as Gen4/Gen5 M.2 slots.',
    tdpPower: '5.2W Peak Load',
    tdpWatts: 5,
    storageCapacityGb: 1000,
    peakBandwidth: '3.5 GB/s Read / 3.0 GB/s Write',
    voltageRails: '3.3V Input → 0.9V Core / 1.8V Flash',
    socket: 'M.2 M-Key PCIe 3.0 x4',
    chipset: 'Gen3 4/8-Ch NVMe 1.3 Controller',
    controllerName: 'Gen3 NVMe 1.3 Controller IC',
    nandSpec: '96-Layer 3D TLC NAND',
    dramSpec: 'DDR3L / LPDDR3 1GB Cache',
    busBw: '3.94 GB/s PCIe 3.0 x4',
  }),
  {
    id: 'nvme_2230_mobile',
    platform: 'mobile',
    boardType: 'nvme',
    boardTypeLabel: 'NVMe SSD',
    name: 'M.2 2230 Compact Mobile NVMe (Gen4 x4)',
    subtitle: '22 × 30 mm Single-Chip Handheld & Ultrabook SSD',
    essentialSummary:
      'Ultra-short M.2 2230 PCIe 4.0 x4 NVMe SSD using Host Memory Buffer (HMB) and single-package 1TB 3D NAND to fit handhelds and thin laptops.',
    tdpPower: '3.8W Peak / 15mW PS4',
    peakBandwidth: '5.2 GB/s Read / 4.7 GB/s Write',
    voltageRails: '3.3V → 0.8V Core / 1.2V NAND',
    formFactor: 'M.2 2230 (22 × 30 mm)',
    socket: 'M.2 M-Key 2230 PCIe 4.0 x4',
    layers: '10-Layer Mini HDI PCB',
    chipset: 'DRAM-Less HMB Gen4 Controller + BGA NAND',
    width: 560,
    height: 420,
    pcbBounds: { x: 20, y: 24, w: 520, h: 372, rx: 10 },
    components: [
      makeComp('m230_key', 'M-KEY', 'M.2 2230 M-Key Connector (PCIe 4.0 x4)', 'pcie', 'pcie_fingers', 30, 120, 44, 180, {
        voltage: '3.3V / 0.8V Diff',
        bandwidth: '7.88 GB/s PCIe 4.0 x4',
        pins: 'M.2 M-Key Gold Fingers',
        summary: 'Connects handheld or ultrabook M.2 2230 bay directly to the APU PCIe 4.0 x4 lanes.',
      }),
      makeComp('m230_ctrl', 'CTRL', 'Low-Power DRAM-Less HMB Gen4 Controller', 'control', 'pch_chip', 120, 138, 126, 144, {
        voltage: '0.8V Core',
        bandwidth: '5.2 GB/s Sequential',
        pins: 'FCBGA + HMB Host Cache',
        summary: 'Uses system LPDDR5X via PCIe Host Memory Buffer to save PCB area and battery power.',
      }),
      makeComp('m230_nand', 'NAND0', 'High-Density 1TB 3D TLC NAND Package', 'storage', 'dram_bank', 288, 96, 174, 224, {
        voltage: '1.2V VCCQ',
        bandwidth: '4× 2400MT/s Flash Channels',
        pins: '152-Ball Multi-Die BGA',
        summary: 'High-density stacked NAND die housing the entire 1TB OS and game library.',
      }),
      makeComp('m230_pmic', 'PMIC', 'Ultra-Low-Idle Buck PMIC', 'power', 'vrm_bank', 124, 52, 120, 62, {
        voltage: '3.3V → 0.8V / 1.2V',
        bandwidth: '3.8W Max',
        pins: 'QFN + Micro Inductors',
        summary: 'Supports sub-15mW ASPM L1.2 deep sleep states on battery power.',
        meta: { orientation: 'horizontal', phases: 3 },
      }),
      makeComp('m230_mh', 'MH1', '2230 Standoff Ground Pad', 'chassis', 'mounting_hole', 494, 196, 26, 26, {
        voltage: 'GND',
        bandwidth: 'Mechanical Mount',
        pins: 'M2 Plated Pad',
        summary: 'Half-circle 2230 mounting screw notch.',
      }),
    ],
    traces: [
      makeTrace('m230_tr_pcie', 'M-Key PCIe 4.0 x4 → HMB Controller', 'pcie', 'm230_key', 'm230_ctrl', [
        'M 74,175 L 120,175',
        'M 74,205 L 120,205',
        'M 74,235 L 120,235',
      ], {
        signalLabel: 'PCIE4_X4_HMB',
        bandwidth: '7.88 GB/s',
        vias: [[96, 205]],
        description: '4× PCIe Gen4 lanes with HMB DMA access to host RAM.',
      }),
      makeTrace('m230_tr_nand', 'Controller → 1TB BGA NAND Array', 'storage', 'm230_ctrl', 'm230_nand', [
        'M 246,172 L 288,172',
        'M 246,208 L 288,208',
        'M 246,244 L 288,244',
      ], {
        signalLabel: 'ONFI_4CH_2400',
        bandwidth: '5.2 GB/s',
        vias: [[267, 208]],
        description: 'High-frequency flash channels linking controller to stacked NAND dies.',
      }),
      makeTrace('m230_tr_pwr', '3.3V Input → Buck PMIC → Controller', 'power', 'm230_key', 'm230_pmic', [
        'M 52,120 L 52,82 L 124,82',
        'M 184,114 L 184,138',
      ], {
        signalLabel: '3V3_PMIC_BUCK',
        layer: 'power',
        width: 2.8,
        vias: [[124, 82]],
        description: 'Feeds low-dropout power stages for mobile sleep efficiency.',
      }),
    ],
  },
  {
    id: 'ufs4_bga_mobile',
    platform: 'mobile',
    boardType: 'nvme',
    boardTypeLabel: 'NVMe SSD',
    name: 'UFS 4.0 Mobile Flash Storage (BGA-153)',
    subtitle: 'Smartphone Dual-Lane M-PHY v5.0 NVMe-Class Storage',
    essentialSummary:
      'Soldered BGA-153 UFS 4.0 smartphone storage package combining dual 23.2 Gbps MIPI M-PHY Gear 5 lanes with 3D V-NAND for 4.2 GB/s read performance.',
    tdpPower: '2.4W Active / <1mW Deep Sleep',
    peakBandwidth: '4.2 GB/s Read / 2.8 GB/s Write',
    voltageRails: '2.5V VCC / 1.2V VCCQ2',
    formFactor: 'FBGA-153 (11 × 13 mm)',
    socket: 'Soldered BGA-153 UFS 4.0',
    layers: '6-Layer Package Substrate',
    chipset: 'MIPI M-PHY Gear 5 + 3D NAND Stack',
    width: 540,
    height: 440,
    pcbBounds: { x: 24, y: 24, w: 492, h: 392, rx: 14 },
    components: [
      makeComp('ufs_bga', 'BGA153', 'FBGA-153 Solder Ball Interface (2-Lane M-PHY)', 'io', 'gold_pads', 46, 94, 82, 250, {
        voltage: '1.2V VCCQ2 / 2.5V VCC',
        bandwidth: '46.4 Gbps Full-Duplex',
        pins: '153 Solder Balls (0.5mm Pitch)',
        summary: 'Dual-lane MIPI M-PHY v5.0 + UniPro v2.0 differential interface soldered onto the smartphone logic board.',
      }),
      makeComp('ufs_ctrl', 'UFS_CTRL', 'UFS 4.0 UniPro Controller & Crypto Engine', 'control', 'pch_chip', 166, 130, 128, 178, {
        voltage: '0.85V Internal Core',
        bandwidth: '4.2 GB/s + Inline AES-256',
        pins: '4nm Flash Controller Die',
        summary: 'Manages WriteBooster SLC cache, Host Performance Booster, and inline file-based encryption.',
      }),
      makeComp('ufs_nand', 'NAND_STACK', '8-High Stacked 3D V-NAND Array (512GB)', 'storage', 'dram_bank', 330, 74, 158, 290, {
        voltage: '2.5V VCC / 1.2V VCCQ2',
        bandwidth: 'Multi-Plane High-IOPS Flash',
        pins: 'Wire-Bonded 8-Die Stack',
        summary: 'Eight ultra-thin 3D TLC NAND dies stacked vertically inside an 11 × 13 mm smartphone footprint.',
      }),
    ],
    traces: [
      makeTrace('ufs_tr_mphy', 'SoC BGA → UFS 4.0 UniPro Controller (MIPI M-PHY)', 'pcie', 'ufs_bga', 'ufs_ctrl', [
        'M 128,176 L 166,176',
        'M 128,218 L 166,218',
        'M 128,260 L 166,260',
      ], {
        signalLabel: 'MIPI_MPHY_G5_2L',
        bandwidth: '4.2 GB/s Duplex',
        vias: [[148, 218]],
        description: 'Differential M-PHY Gear 5 TX/RX lanes carrying UFS SCSI command descriptors.',
      }),
      makeTrace('ufs_tr_nand', 'UniPro Controller → Stacked 3D V-NAND', 'storage', 'ufs_ctrl', 'ufs_nand', [
        'M 294,168 L 330,168',
        'M 294,218 L 330,218',
        'M 294,268 L 330,268',
      ], {
        signalLabel: 'INTERNAL_NAND_BUS',
        bandwidth: 'Multi-Plane Parallel',
        vias: [[312, 218]],
        description: 'Short package-substrate routing from controller die to stacked 3D NAND dies.',
      }),
    ],
  },
];
