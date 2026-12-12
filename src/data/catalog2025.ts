import type { HardwareBoard } from '../types';
import { createNvme2280Board, makeComp, makeTrace } from './extraBoards';

export function createDesktopCpuBoard(cfg: {
  id: string;
  platform?: 'pc' | 'mobile';
  name: string;
  subtitle: string;
  essentialSummary: string;
  tdpPower: string;
  tdpWatts: number;
  peakBandwidth: string;
  voltageRails: string;
  formFactor: string;
  socket: string;
  layers: string;
  chipset: string;
  dieALabel: string;
  dieAName: string;
  dieASummary: string;
  dieBLabel: string;
  dieBName: string;
  dieBSummary: string;
  padRightLabel: string;
}): HardwareBoard {
  return {
    id: cfg.id,
    platform: cfg.platform || 'pc',
    boardType: 'cpu',
    boardTypeLabel: 'CPU',
    name: cfg.name,
    subtitle: cfg.subtitle,
    essentialSummary: cfg.essentialSummary,
    tdpPower: cfg.tdpPower,
    tdpWatts: cfg.tdpWatts,
    peakBandwidth: cfg.peakBandwidth,
    voltageRails: cfg.voltageRails,
    formFactor: cfg.formFactor,
    socket: cfg.socket,
    layers: cfg.layers,
    chipset: cfg.chipset,
    width: 760,
    height: 760,
    pcbBounds: { x: 20, y: 20, w: 720, h: 720, rx: 14 },
    components: [
      makeComp(`${cfg.id}_pads_l`, 'LGA_L', 'Left Memory Channel Contact Bank', 'memory', 'gold_pads', 46, 120, 64, 520, {
        voltage: '1.1V VDDQ',
        bandwidth: cfg.peakBandwidth,
        pins: 'Channel A Memory Contacts',
        summary: 'Routes primary memory channel signals and core power delivery rails to the motherboard socket.',
      }),
      makeComp(`${cfg.id}_pads_r`, 'LGA_R', cfg.padRightLabel, 'pcie', 'gold_pads', 650, 120, 64, 520, {
        voltage: '0.8–1.1V',
        bandwidth: 'Memory Ch B + PCIe Lanes',
        pins: 'Channel B + PCIe SerDes',
        summary: 'Routes second memory channel and high-speed PCIe root lanes to GPU and NVMe slots.',
      }),
      makeComp(`${cfg.id}_die_a`, cfg.dieALabel, cfg.dieAName, 'compute', 'silicon_block', 164, 146, 420, 224, {
        voltage: cfg.voltageRails,
        bandwidth: cfg.chipset,
        pins: 'Hybrid-Bond / Flip-Chip Die',
        summary: cfg.dieASummary,
      }),
      makeComp(`${cfg.id}_die_b`, cfg.dieBLabel, cfg.dieBName, 'io', 'gpu_die', 164, 416, 420, 200, {
        voltage: '1.05V SoC / IOD',
        bandwidth: cfg.peakBandwidth,
        pins: 'IMC + PCIe Root Complex',
        summary: cfg.dieBSummary,
      }),
    ],
    traces: [
      makeTrace(`${cfg.id}_tr_fab`, 'Internal Interconnect: Compute ↔ I/O & IMC', 'data', `${cfg.id}_die_a`, `${cfg.id}_die_b`, [
        'M 250,370 L 250,416',
        'M 374,370 L 374,416',
        'M 498,370 L 498,416',
      ], {
        signalLabel: 'DIE_TO_DIE_BUS',
        bandwidth: '200+ GB/s',
        vias: [[374, 392]],
        description: 'High-density die-to-die bus linking compute cores and L3 cache to memory controllers.',
      }),
      makeTrace(`${cfg.id}_tr_mem_l`, 'IMC → Left Memory Channel Pads', 'memory', `${cfg.id}_die_b`, `${cfg.id}_pads_l`, [
        'M 164,484 L 110,484',
        'M 164,536 L 110,536',
      ], {
        signalLabel: 'DDR_CHA_PHY',
        voltage: '1.1V',
        bandwidth: cfg.peakBandwidth,
        description: 'Length-matched memory traces feeding left socket channel.',
      }),
      makeTrace(`${cfg.id}_tr_mem_r`, 'IMC & PCIe → Right Socket Pads', 'pcie', `${cfg.id}_die_b`, `${cfg.id}_pads_r`, [
        'M 584,484 L 650,484',
        'M 584,536 L 650,536',
      ], {
        signalLabel: 'DDR_CHB_PCIE',
        voltage: '0.8V Diff',
        bandwidth: cfg.peakBandwidth,
        description: 'Routes secondary DRAM channel and PCIe root lanes to motherboard.',
      }),
    ],
  };
}

export function createGpuPcbBoard(cfg: {
  id: string;
  name: string;
  subtitle: string;
  essentialSummary: string;
  tdpPower: string;
  tdpWatts: number;
  peakBandwidth: string;
  voltageRails: string;
  formFactor: string;
  socket: string;
  layers: string;
  chipset: string;
  gpuDesignator: string;
  gpuDieName: string;
  gpuSummary: string;
  vramChipsTop: number;
  vramChipsSide: number;
  vramSpec: string;
  vrmPhases: number;
}): HardwareBoard {
  const cId = cfg.id;
  return {
    id: cfg.id,
    platform: 'pc',
    boardType: 'gpu',
    boardTypeLabel: 'GPU',
    name: cfg.name,
    subtitle: cfg.subtitle,
    essentialSummary: cfg.essentialSummary,
    tdpPower: cfg.tdpPower,
    tdpWatts: cfg.tdpWatts,
    peakBandwidth: cfg.peakBandwidth,
    voltageRails: cfg.voltageRails,
    formFactor: cfg.formFactor,
    socket: cfg.socket,
    layers: cfg.layers,
    chipset: cfg.chipset,
    width: 980,
    height: 620,
    pcbBounds: { x: 20, y: 20, w: 940, h: 550, rx: 14 },
    components: [
      makeComp(`${cId}_io`, 'DISP_IO', 'DisplayPort 2.1b UHBR20 + HDMI 2.1b Bracket', 'io', 'display_io', 38, 92, 62, 260, {
        voltage: '3.3V / TMDS / DP Diff',
        bandwidth: '80 Gbps DP 2.1b',
        pins: '3× DP 2.1b + 1× HDMI 2.1b',
        summary: 'Drives high-refresh 4K/8K displays straight from the GPU display engine.',
      }),
      makeComp(`${cId}_vram_t`, 'VRAM_TOP', `${cfg.vramSpec} Top Memory Bank`, 'memory', 'vram_bank', 270, 56, 360, 74, {
        voltage: '1.1V–1.35V FB_VDDQ',
        bandwidth: cfg.peakBandwidth,
        pins: 'PAM3/PAM4 High-Speed BGA',
        summary: 'Upper memory IC bank connected via ultra-short matched differential pairs.',
        meta: { orientation: 'horizontal', chips: cfg.vramChipsTop },
      }),
      makeComp(`${cId}_die`, cfg.gpuDesignator, cfg.gpuDieName, 'compute', 'gpu_die', 330, 166, 240, 236, {
        voltage: '0.72–1.08V NVVDD/VDD_GFX',
        bandwidth: cfg.peakBandwidth,
        pins: '4nm High-Density FCBGA',
        summary: cfg.gpuSummary,
      }),
      makeComp(`${cId}_vram_r`, 'VRAM_EAST', `${cfg.vramSpec} East Memory Bank`, 'memory', 'vram_bank', 596, 174, 82, 224, {
        voltage: '1.1V–1.35V FB_VDDQ',
        bandwidth: cfg.peakBandwidth,
        pins: 'High-Speed Framebuffer BGA',
        summary: 'Side memory bank completing the full 256-bit / 512-bit framebuffer bus.',
        meta: { orientation: 'vertical', chips: cfg.vramChipsSide },
      }),
      makeComp(`${cId}_vrm`, 'GPU_VRM', `${cfg.vrmPhases}-Phase DrMOS GPU Core VRM`, 'power', 'vrm_bank', 720, 108, 138, 354, {
        voltage: '12V → 0.85V Core',
        bandwidth: cfg.tdpPower,
        pins: `${cfg.vrmPhases}× 70A–90A Smart Power Stages`,
        summary: 'Multi-phase voltage regulator delivering clean high-amperage current to the GPU core.',
        meta: { orientation: 'vertical', phases: Math.min(10, cfg.vrmPhases) },
      }),
      makeComp(`${cId}_pwr`, 'PWR_IN', '12V-2x6 / Dual 8-Pin +12V Power Header', 'power', 'eps_8', 874, 150, 62, 110, {
        voltage: '+12V DC',
        bandwidth: cfg.tdpPower,
        pins: 'High-Current +12V Input + Sense',
        summary: 'Primary +12V GPU power input feeding the DrMOS VRM bank.',
      }),
      makeComp(`${cId}_pcie`, 'PCIE_X16', `${cfg.socket} Edge Connector`, 'pcie', 'pcie_fingers', 152, 526, 470, 44, {
        voltage: '0.8V Diff + 12V Slot',
        bandwidth: 'PCIe 5.0 x16 (128 GB/s)',
        pins: '164-Pin Edge Fingers',
        summary: 'Direct CPU PCIe 5.0 x16 host bus connecting VRAM/Compute DMA queues to host system.',
      }),
    ],
    traces: [
      makeTrace(`${cId}_tr_pcie`, 'GPU Die ↔ PCIe 5.0 x16 Edge Fingers', 'pcie', `${cId}_die`, `${cId}_pcie`, [
        'M 410,402 L 410,526',
        'M 450,402 L 450,526',
        'M 490,402 L 490,526',
      ], {
        signalLabel: 'PCIE5_X16_HOST',
        voltage: '0.8V Diff',
        bandwidth: '128 GB/s Duplex',
        vias: [[450, 468]],
        description: '16 differential PCIe 5.0 lanes connecting the GPU to the motherboard CPU.',
      }),
      makeTrace(`${cId}_tr_vram1`, 'GPU Memory PHY → Top VRAM Bank', 'memory', `${cId}_die`, `${cId}_vram_t`, [
        'M 390,166 L 390,130',
        'M 450,166 L 450,130',
        'M 510,166 L 510,130',
      ], {
        signalLabel: 'GDDR_CTRL_UPPER',
        voltage: '1.2V',
        bandwidth: cfg.peakBandwidth,
        vias: [[450, 148]],
        description: 'Ultra-short PAM3/NRZ memory channels feeding the upper framebuffer chips.',
      }),
      makeTrace(`${cId}_tr_vram2`, 'GPU Memory PHY → East VRAM Bank', 'memory', `${cId}_die`, `${cId}_vram_r`, [
        'M 570,220 L 596,220',
        'M 570,284 L 596,284',
        'M 570,348 L 596,348',
      ], {
        signalLabel: 'GDDR_CTRL_EAST',
        voltage: '1.2V',
        bandwidth: cfg.peakBandwidth,
        description: 'East memory controller channels driving adjacent GDDR ICs.',
      }),
      makeTrace(`${cId}_tr_pwr`, '+12V Input → VRM Bank → GPU Core', 'power', `${cId}_pwr`, `${cId}_vrm`, [
        'M 874,205 L 858,205',
        'M 720,240 L 570,240',
        'M 720,310 L 570,310',
      ], {
        signalLabel: 'NVVDD_CORE_RAIL',
        voltage: '12V → 0.85V',
        bandwidth: cfg.tdpPower,
        layer: 'power',
        width: 4.0,
        vias: [[650, 240], [650, 310]],
        description: 'Heavy 2oz copper internal power plane delivering regulated core current.',
      }),
      makeTrace(`${cId}_tr_disp`, 'GPU Display Engine → DisplayPort / HDMI Bracket', 'io', `${cId}_die`, `${cId}_io`, [
        'M 330,222 L 100,222',
        'M 330,256 L 100,256',
      ], {
        signalLabel: 'DP21_UHBR20_OUT',
        bandwidth: '80 Gbps/link',
        vias: [[210, 222]],
        description: 'High-speed display differential outputs routed to rear bracket.',
      }),
    ],
  };
}

export function createRamModuleBoard(cfg: {
  id: string;
  platform?: 'pc' | 'mobile';
  name: string;
  subtitle: string;
  essentialSummary: string;
  tdpPower: string;
  tdpWatts: number;
  ramCapacityGb: number;
  peakBandwidth: string;
  voltageRails: string;
  formFactor: string;
  socket: string;
  chipset: string;
  icLabel: string;
}): HardwareBoard {
  const cId = cfg.id;
  return {
    id: cfg.id,
    platform: cfg.platform || 'pc',
    boardType: 'ram',
    boardTypeLabel: 'RAM',
    name: cfg.name,
    subtitle: cfg.subtitle,
    essentialSummary: cfg.essentialSummary,
    tdpPower: cfg.tdpPower,
    tdpWatts: cfg.tdpWatts,
    ramCapacityGb: cfg.ramCapacityGb,
    peakBandwidth: cfg.peakBandwidth,
    voltageRails: cfg.voltageRails,
    formFactor: cfg.formFactor,
    socket: cfg.socket,
    layers: '10-Layer Controlled-Impedance PCB',
    chipset: cfg.chipset,
    width: 980,
    height: 360,
    pcbBounds: { x: 20, y: 26, w: 940, h: 300, rx: 10 },
    components: [
      makeComp(`${cId}_ic1`, 'DRAM_0_3', `${cfg.icLabel} Rank A (4× ICs)`, 'memory', 'dram_bank', 64, 62, 340, 148, {
        voltage: cfg.voltageRails,
        bandwidth: cfg.peakBandwidth,
        pins: 'Quad DRAM BGA Array',
        summary: `First rank of ${cfg.icLabel} memory arrays contributing half of the module's ${cfg.ramCapacityGb} GB capacity.`,
      }),
      makeComp(`${cId}_pmic`, 'PMIC_SPD', 'On-Module PMIC / SPD Hub Controller', 'power', 'pch_chip', 440, 74, 100, 126, {
        voltage: cfg.voltageRails,
        bandwidth: 'SPD Telemetry + Buck Rails',
        pins: 'QFN PMIC + I3C SPD',
        summary: 'Generates clean VDD/VDDQ/VPP rails on the module and stores XMP/EXPO timing profiles.',
      }),
      makeComp(`${cId}_ic2`, 'DRAM_4_7', `${cfg.icLabel} Rank B (4× ICs)`, 'memory', 'dram_bank', 576, 62, 340, 148, {
        voltage: cfg.voltageRails,
        bandwidth: cfg.peakBandwidth,
        pins: 'Quad DRAM BGA Array',
        summary: `Second rank completing the ${cfg.ramCapacityGb} GB module capacity.`,
      }),
      makeComp(`${cId}_edge`, 'DIMM_EDGE', `${cfg.socket} Gold Edge Fingers`, 'memory', 'pcie_fingers', 54, 266, 872, 46, {
        voltage: cfg.voltageRails,
        bandwidth: cfg.peakBandwidth,
        pins: cfg.socket,
        summary: 'High-speed gold edge connector linking memory DQ/CA/CLK lines into the motherboard DIMM slot.',
      }),
    ],
    traces: [
      makeTrace(`${cId}_tr_ca`, 'PMIC/SPD → Rank A DRAM ICs', 'memory', `${cId}_pmic`, `${cId}_ic1`, [
        'M 440,118 L 404,118',
        'M 440,152 L 404,152',
      ], {
        signalLabel: 'CA_CLK_PWR_L',
        bandwidth: cfg.peakBandwidth,
        description: 'Command/address and power distribution to Rank A memory devices.',
      }),
      makeTrace(`${cId}_tr_cb`, 'PMIC/SPD → Rank B DRAM ICs', 'memory', `${cId}_pmic`, `${cId}_ic2`, [
        'M 540,118 L 576,118',
        'M 540,152 L 576,152',
      ], {
        signalLabel: 'CA_CLK_PWR_R',
        bandwidth: cfg.peakBandwidth,
        description: 'Command/address and power distribution to Rank B memory devices.',
      }),
      makeTrace(`${cId}_tr_dq`, 'DRAM Ranks ↔ Gold Edge Fingers', 'memory', `${cId}_ic1`, `${cId}_edge`, [
        'M 180,210 L 180,266',
        'M 300,210 L 300,266',
        'M 740,210 L 740,266',
      ], {
        signalLabel: 'DQ_DQS_64B',
        bandwidth: cfg.peakBandwidth,
        vias: [[240, 238], [740, 238]],
        description: 'Matched 64-bit data and strobe bus connecting DRAM dies to motherboard slot.',
      }),
    ],
  };
}

export const CATALOG_2025_BOARDS: HardwareBoard[] = [
  // ======================== NVIDIA DGX SPARK SYSTEM BOARD ========================
  {
    id: 'dgx_spark_pcb',
    platform: 'pc',
    boardType: 'motherboard',
    boardTypeLabel: 'Motherboard',
    name: 'NVIDIA DGX Spark (GB10 Supercomputer Board)',
    subtitle: '1-PFLOP Personal AI Desktop Supercomputer Logic Board (Grace + Blackwell)',
    essentialSummary:
      'Ultra-compact NVIDIA DGX Spark logic board uniting a 20-core Grace ARM CPU and Blackwell GB10 FP4 Tensor GPU over 900 GB/s NVLink-C2C with 128GB Unified LPDDR5X and dual 200GbE ConnectX-7.',
    tdpPower: '170W–240W Combined System (USB-PD / DC)',
    tdpWatts: 25,
    ramCapacityGb: 128,
    peakBandwidth: '273 GB/s Unified + 400 Gb/s ConnectX-7',
    voltageRails: '20V/28V DC → 0.8V Grace/Blackwell + 1.05V LPDDR5X',
    formFactor: 'Compact AI Workstation (150 × 150 mm)',
    socket: 'GB10 Grace Blackwell Superchip',
    layers: '16-Layer High-Density HDI PCB',
    chipset: 'GB10 Superchip + ConnectX-7 SmartNIC',
    width: 900,
    height: 760,
    pcbBounds: { x: 24, y: 24, w: 852, h: 712, rx: 16 },
    compat: {
      cpus: ['grace_gb10_soc'],
      gpus: ['blackwell_gb10_gpu'],
      rams: ['lpddr5x_128g_unified'],
      nvmes: ['pcie5_nvme_4tb_2280', 'pcie5_nvme_2280', 'pcie4_nvme_4tb_2280', 'pcie4_nvme_2280'],
      socketLabel: 'GB10 Grace ARMv9.2 SoC',
      gpuSlotLabel: 'Blackwell GB10 NVLink-C2C',
      ramSlotLabel: '128GB Unified LPDDR5X-9400',
      nvmeSlotLabel: 'M.2 2280 PCIe Gen5 / Gen4 x4',
    },
    components: [
      makeComp('spark_cx7', 'CX7_NIC', 'Dual 200GbE ConnectX-7 QSFP112 Clustering I/O', 'io', 'rear_io', 48, 86, 86, 300, {
        voltage: '3.3V / 0.8V SerDes',
        bandwidth: '400 Gbps (2× 200GbE RDMA)',
        pins: 'Dual QSFP112 Ports',
        summary: 'Links two DGX Spark nodes directly via RoCEv2 to scale 200B+ to 405B LLM inference.',
      }),
      makeComp('spark_vrm', 'GB10_VRM', '14-Phase Compact Digital Tensor VRM', 'power', 'vrm_bank', 200, 54, 410, 86, {
        voltage: '24V → 0.78V Blackwell/Grace',
        bandwidth: '240W Sustained Delivery',
        pins: '14× Smart Power Stages',
        summary: 'Compact high-efficiency VRM feeding both the Grace CPU cluster and Blackwell FP4 Tensor cores.',
        meta: { orientation: 'horizontal', phases: 8 },
      }),
      makeComp('spark_cpu', 'GRACE_CPU', 'Grace GB10 20-Core ARM CPU Socket / Site', 'cpu', 'cpu_socket', 190, 186, 220, 210, {
        voltage: '0.82V Grace Core',
        bandwidth: '900 GB/s NVLink-C2C',
        pins: 'BGA Superchip Compute Tile',
        summary: '10× Cortex-X925 + 10× Cortex-A725 ARMv9.2 CPU complex orchestrating AI workloads and NVMe/NIC DMA.',
      }),
      makeComp('spark_gpu', 'GB10_GPU', 'Blackwell GB10 Tensor GPU Site (NVLink-C2C)', 'pcie', 'pcie_slot', 446, 186, 250, 210, {
        voltage: '0.78V Tensor Core',
        bandwidth: '1,000 AI TOPS / 1 PFLOP FP4',
        pins: 'NVLink-C2C Coherent Die Bridge',
        summary: 'Blackwell GPU engine with 5th-gen FP4 Tensor cores wired coherently to the Grace CPU.',
        meta: { reinforced: true },
      }),
      makeComp('spark_mem', 'LPDDR5X_128G', '128GB Unified Coherent LPDDR5X-9400 Bank', 'memory', 'dimm_slot', 190, 444, 506, 92, {
        voltage: '1.05V VDD2 / 0.5V VDDQ',
        bandwidth: '273 GB/s Coherent Pool',
        pins: '256-Bit Wide LPDDR5X Packages',
        summary: 'Shared coherent 128GB memory pool accessible identically by Grace CPU and Blackwell GPU.',
      }),
      makeComp('spark_nvme', 'M2_NVME', 'M.2 2280 NVMe SSD Bay (PCIe 5.0/4.0 x4)', 'storage', 'm2_slot', 190, 574, 380, 96, {
        voltage: '3.3V / 0.8V Diff',
        bandwidth: 'Up to 14.5 GB/s NVMe',
        pins: 'M.2 M-Key 75-Pin',
        summary: 'High-speed local M.2 NVMe bay holding multi-terabyte AI model checkpoints and datasets.',
      }),
      makeComp('spark_usbc', 'USB4_HDMI', '4× USB4 40Gbps + HDMI 2.1a I/O Header', 'io', 'header_pins', 640, 566, 174, 108, {
        voltage: '28V USB-PD 3.1 / 5V',
        bandwidth: '40 Gbps USB4 + 48 Gbps HDMI',
        pins: 'Type-C PD + Display Retimers',
        summary: 'Supports 240W USB-PD EPR power input and local 4K/8K monitor output.',
      }),
      makeComp('spark_bmc', 'MGMT_IC', 'DGX OS Firmware & Telemetry Controller', 'control', 'ic_qfp', 736, 216, 86, 86, {
        voltage: '3.3V Standby',
        bandwidth: 'SPI Flash + Thermal Telemetry',
        pins: 'LQFP-64',
        summary: 'Monitors Grace/Blackwell thermals, fan curve, and NVIDIA DGX OS boot state.',
      }),
    ],
    traces: [
      makeTrace('spark_tr_c2c', 'NVLink-C2C Coherent Die Bridge: Grace ↔ Blackwell', 'data', 'spark_cpu', 'spark_gpu', [
        'M 410,248 L 446,248',
        'M 410,292 L 446,292',
        'M 410,336 L 446,336',
      ], {
        signalLabel: 'NVLINK_C2C_900GBS',
        bandwidth: '900 GB/s Coherent',
        impedance: 'High-Density Interconnect',
        vias: [[428, 292]],
        description: 'Coherent chip-to-chip fabric uniting Grace CPU and Blackwell GPU into a single unified memory space.',
      }),
      makeTrace('spark_tr_mem', 'GB10 Superchip ↔ 128GB Unified LPDDR5X Bank', 'memory', 'spark_gpu', 'spark_mem', [
        'M 300,396 L 300,444',
        'M 440,396 L 440,444',
        'M 570,396 L 570,444',
      ], {
        signalLabel: 'LPDDR5X_256B_9400',
        voltage: '1.05V',
        bandwidth: '273 GB/s',
        vias: [[440, 420]],
        description: '256-bit unified memory array accessed seamlessly by CPU and Tensor GPU.',
      }),
      makeTrace('spark_tr_nvme', 'Grace PCIe Root → M.2 NVMe Storage Bay', 'storage', 'spark_cpu', 'spark_nvme', [
        'M 218,396 L 146,396 L 146,620 L 190,620',
      ], {
        signalLabel: 'PCIE_NVME_X4',
        bandwidth: '14.5 GB/s',
        vias: [[146, 512]],
        description: 'Streams weights directly from M.2 NVMe flash into 128GB unified memory.',
      }),
      makeTrace('spark_tr_nic', 'Blackwell / Grace PCIe 5.0 → ConnectX-7 Dual 200GbE', 'pcie', 'spark_cpu', 'spark_cx7', [
        'M 190,234 L 134,234',
        'M 190,278 L 134,278',
      ], {
        signalLabel: 'PCIE5_CX7_400G',
        bandwidth: '400 Gb/s Cluster Link',
        vias: [[162, 234]],
        description: 'Feeds dual 200GbE QSFP112 RoCEv2 ports for two-node DGX Spark clustering.',
      }),
      makeTrace('spark_tr_pwr', '14-Phase VRM → Grace + Blackwell Superchip', 'power', 'spark_vrm', 'spark_gpu', [
        'M 300,140 L 300,186',
        'M 560,140 L 560,186',
      ], {
        signalLabel: 'VDD_GB10_240W',
        layer: 'power',
        width: 4.0,
        vias: [[300, 162], [560, 162]],
        description: 'High-current low-voltage power delivery plane.',
      }),
    ],
  },

  // ======================== NEW CPUS (X3D / SERVER / GRACE) ========================
  createDesktopCpuBoard({
    id: 'ryzen9_9950x3d_cpu',
    name: 'Ryzen 9 9950X3D (AM5 Dual-CCD V-Cache)',
    subtitle: '16-Core / 32-Thread Zen 5 Flagship + 144MB Cache (2nd-Gen 3D V-Cache)',
    essentialSummary:
      'Dual-CCD AM5 flagship combining an 8-core 3D V-Cache CCD (64MB stacked beneath cores) with a high-frequency 8-core Zen 5 CCD for 144MB combined cache.',
    tdpPower: '170W TDP / 200W PPT',
    tdpWatts: 170,
    peakBandwidth: '96+ GB/s Dual-Ch DDR5 + 144MB Cache',
    voltageRails: '0.80–1.35V VDDCR / 1.15V SoC',
    formFactor: 'AM5 LGA 1718 (45 × 45 mm)',
    socket: 'AM5 (LGA 1718)',
    layers: '12-Layer Organic Substrate',
    chipset: '2× Zen 5 CCD (1× X3D) + cIOD',
    dieALabel: '2×_CCD_X3D',
    dieAName: 'CCD0 (64MB Under-Compute 3D V-Cache) + CCD1 (High-Clock Zen 5)',
    dieASummary: 'Asymmetric dual-CCD package pairing 96MB L3 on CCD0 with maximum boost clocks on CCD1.',
    dieBLabel: '6NM_IOD',
    dieBName: '6nm AM5 I/O Die (Dual DDR5 + 28× PCIe 5.0)',
    dieBSummary: 'Integrates dual-channel DDR5 memory controller, RDNA2 display, and 28 PCIe Gen5 lanes.',
    padRightLabel: 'Right AM5 LGA Bank (DDR5 Ch B + 28× PCIe 5.0)',
  }),
  createDesktopCpuBoard({
    id: 'ryzen7_7800x3d_cpu',
    name: 'Ryzen 7 7800X3D (AM5 Zen 4 V-Cache)',
    subtitle: '8-Core Zen 4 CCD + 64MB Top-Mounted TSV 3D V-Cache (104MB Total Cache)',
    essentialSummary:
      'Ultra-efficient AM5 gaming CPU featuring a single 5nm Zen 4 compute chiplet bonded via copper TSVs to 64MB 3D V-Cache SRAM for 104MB combined L2+L3.',
    tdpPower: '120W TDP / ~80W Typical Gaming',
    tdpWatts: 120,
    peakBandwidth: '83+ GB/s Dual-Ch DDR5 + 104MB Cache',
    voltageRails: '0.85–1.25V VDDCR / 1.15V SoC',
    formFactor: 'AM5 LGA 1718 (45 × 45 mm)',
    socket: 'AM5 (LGA 1718)',
    layers: '12-Layer Organic Substrate',
    chipset: '1× Zen 4 CCD + 64MB 3D V-Cache + IOD',
    dieALabel: 'ZEN4_X3D',
    dieAName: '5nm Zen 4 8C CCD + 64MB Top TSV 3D V-Cache',
    dieASummary: 'Triples L3 cache from 32MB to 96MB directly over the CCD via hybrid copper-to-copper bonds.',
    dieBLabel: '6NM_IOD',
    dieBName: '6nm AM5 I/O Die (DDR5 + PCIe 5.0)',
    dieBSummary: 'Connects Zen 4 cores to DDR5 slots and 28 lanes of PCIe Gen5.',
    padRightLabel: 'Right AM5 LGA Bank (DDR5 Ch B + PCIe 5.0)',
  }),
  createDesktopCpuBoard({
    id: 'ryzen7_5700x3d_cpu',
    name: 'Ryzen 7 5700X3D (AM4 3D V-Cache)',
    subtitle: '8-Core / 16-Thread Zen 3 AM4 Processor with 96MB L3 Cache',
    essentialSummary:
      'Drop-in AM4 gaming upgrade combining 8 Zen 3 cores and 64MB stacked 3D V-Cache over PCIe 4.0 and DDR4 dual-channel memory.',
    tdpPower: '105W TDP / 142W PPT',
    tdpWatts: 105,
    peakBandwidth: '51.2 GB/s DDR4 + 96MB L3 Cache',
    voltageRails: '0.90–1.30V VDDCR',
    formFactor: 'AM4 PGA 1331 (40 × 40 mm)',
    socket: 'AM4 (PGA 1331)',
    layers: '10-Layer Organic Substrate',
    chipset: '1× Zen 3 CCD + 64MB V-Cache + cIOD',
    dieALabel: 'ZEN3_X3D',
    dieAName: '7nm Zen 3 8C CCD + 64MB 3D V-Cache',
    dieASummary: '96MB unified L3 cache dramatically lowers DRAM stall latency in AM4 systems.',
    dieBLabel: '12NM_IOD',
    dieBName: '12nm AM4 I/O Die (DDR4 + 24× PCIe 4.0)',
    dieBSummary: 'Dual-channel DDR4 IMC and PCIe 4.0 lanes to GPU and M.2 NVMe.',
    padRightLabel: 'Right AM4 Pin Grid (DDR4 Ch B + PCIe 4.0)',
  }),
  createDesktopCpuBoard({
    id: 'core_i9_14900ks_cpu',
    name: 'Core i9-14900KS (LGA 1700 Hybrid 6.2GHz)',
    subtitle: '24-Core (8P + 16E) Monolithic Raptor Lake-S Refresh Flagship',
    essentialSummary:
      'Special-edition 24-core Intel desktop CPU hitting 6.2 GHz thermal velocity boost on P-cores with dual-controller DDR5/DDR4 memory support.',
    tdpPower: '150W Base / 253W MTP',
    tdpWatts: 253,
    peakBandwidth: '89.6 GB/s Dual-Ch DDR5-5600+',
    voltageRails: '0.85–1.45V VCore',
    formFactor: 'LGA 1700 (37.5 × 45 mm)',
    socket: 'LGA 1700',
    layers: '12-Layer Organic Substrate',
    chipset: '8P + 16E Cores + Ring Bus',
    dieALabel: 'RPL_24C',
    dieAName: '8 Raptor Cove P-Cores + 4× Quad Gracemont E-Core Clusters',
    dieASummary: 'High-clock monolithic silicon connected via unified L3 ring interconnect.',
    dieBLabel: 'IMC_PCIE',
    dieBName: 'UHD 770 Graphics + Dual DDR5 IMC + 16× PCIe 5.0',
    dieBSummary: 'Drives GPU PCIe 5.0 x16, CPU M.2 PCIe 4.0 x4, and DMI 4.0 x8 to B760/Z790 PCH.',
    padRightLabel: 'Right LGA1700 Bank (DDR5 Ch B + PCIe 5.0)',
  }),
  createDesktopCpuBoard({
    id: 'epyc_9755_turin_cpu',
    name: 'EPYC 9755 Turin 128C (SP5 Zen 5)',
    subtitle: '128-Core / 256-Thread 4nm Zen 5 Server Processor (512MB L3)',
    essentialSummary:
      'Dual-socket capable SP5 Zen 5 flagship stacking 16× 4nm CCDs around a 12-channel DDR5-6000 ECC I/O Die for 576 GB/s memory bandwidth per socket.',
    tdpPower: '500W cTDP',
    tdpWatts: 500,
    peakBandwidth: '576 GB/s (12-Ch DDR5-6000 ECC)',
    voltageRails: '0.85–1.12V VDDCR_CPU / 1.1V VDDIO',
    formFactor: 'Socket SP5 LGA 6096',
    socket: 'Socket SP5 / sTR5',
    layers: '18-Layer ABF Server Substrate',
    chipset: '16× Zen 5 CCD + 1× cIOD',
    dieALabel: '16X_ZEN5',
    dieAName: '16× TSMC 4nm Zen 5 CCD Array (128C / 512MB L3)',
    dieASummary: 'Sixteen Zen 5 compute chiplets delivering full AVX-512 512-bit datapaths for HPC & AI.',
    dieBLabel: 'TURIN_IOD',
    dieBName: 'Server I/O Die (12-Ch DDR5-6000 + 128× PCIe 5.0 + xGMI)',
    dieBSummary: 'Supports 12 DDR5 ECC RDIMM channels and CXL 2.0 / 2P NUMA links.',
    padRightLabel: 'Right SP5 LGA Bank (6-Ch DDR5 + xGMI Links)',
  }),
  createDesktopCpuBoard({
    id: 'grace_gb10_soc',
    name: 'NVIDIA Grace GB10 20-Core CPU (DGX Spark)',
    subtitle: '10× ARM Cortex-X925 + 10× Cortex-A725 SoC Tile with NVLink-C2C',
    essentialSummary:
      '20-core Armv9.2 processor chiplet built into the DGX Spark GB10 Superchip, sharing 128GB unified LPDDR5X coherently with the Blackwell GPU over 900 GB/s NVLink-C2C.',
    tdpPower: '65W Grace CPU Tile Share',
    tdpWatts: 65,
    peakBandwidth: '900 GB/s NVLink-C2C + 273 GB/s LPDDR5X',
    voltageRails: '0.82V VDD_GRACE / 1.05V VDDQ',
    formFactor: 'GB10 CoWoS-S Superchip Die',
    socket: 'GB10 Grace Blackwell Superchip',
    layers: 'CoWoS-S Silicon Interposer',
    chipset: '10× Cortex-X925 + 10× Cortex-A725',
    dieALabel: 'ARMV9_20C',
    dieAName: '10× Cortex-X925 Performance + 10× Cortex-A725 Efficiency',
    dieASummary: 'Executes Linux / CUDA host threads, Python/PyTorch orchestration, and RoCEv2 RDMA networking.',
    dieBLabel: 'C2C_PHY',
    dieBName: 'NVLink-C2C 900 GB/s Coherent Fabric & LPDDR5X IMC',
    dieBSummary: 'Maintains hardware cache coherency between ARM cores, Blackwell Tensor cores, and 128GB memory.',
    padRightLabel: 'NVLink-C2C Micro-Bumps → Blackwell GB10 Tile',
  }),

  // ======================== NEW GPUS (BLACKWELL + RX 9070 XT) ========================
  createGpuPcbBoard({
    id: 'rtx_pro_6000_blackwell',
    name: 'NVIDIA RTX PRO 6000 Blackwell (96GB GDDR7 ECC)',
    subtitle: 'GB202 Workstation & Server GPU — 24,064 CUDA Cores + 96GB GDDR7',
    essentialSummary:
      'Flagship Blackwell GB202 professional GPU featuring 96GB ECC GDDR7 over a 512-bit clamshell bus (1,792 GB/s) and 4,000 AI TOPS FP4.',
    tdpPower: '600W TBP (12V-2x6)',
    tdpWatts: 600,
    peakBandwidth: '1,792 GB/s (512-bit GDDR7 ECC)',
    voltageRails: '+12V → 0.78V NVVDD / 1.15V FBVDD',
    formFactor: 'Dual-Slot Full-Height Workstation',
    socket: 'PCIe 5.0 x16',
    layers: '16-Layer High-Tg Server PCB',
    chipset: 'Blackwell GB202 (750 mm² TSMC 4NP)',
    gpuDesignator: 'GB202_PRO',
    gpuDieName: 'GB202 Blackwell Die (24,064 CUDA / 752 Tensor Cores)',
    gpuSummary: 'Full workstation GB202 silicon paired with ECC GDDR7 clamshell arrays for massive local LLMs.',
    vramChipsTop: 6,
    vramChipsSide: 4,
    vramSpec: '96GB GDDR7 ECC (28 Gbps)',
    vrmPhases: 24,
  }),
  createGpuPcbBoard({
    id: 'rtx_5080_blackwell',
    name: 'NVIDIA GeForce RTX 5080 (Blackwell GB203)',
    subtitle: 'GB203-400 PCB — 10,752 CUDA Cores + 16GB 30Gbps GDDR7',
    essentialSummary:
      'Blackwell GB203 desktop GPU using 30 Gbps PAM3 GDDR7 across a 256-bit bus (960 GB/s) with 5th-gen FP4 Tensor cores and PCIe 5.0 x16.',
    tdpPower: '360W TGP (12V-2x6)',
    tdpWatts: 360,
    peakBandwidth: '960 GB/s (256-bit GDDR7 @ 30 Gbps)',
    voltageRails: '+12V → 0.85V NVVDD / 1.15V FBVDD',
    formFactor: 'Reference Short-PCB ATX Add-in Card',
    socket: 'PCIe 5.0 x16',
    layers: '12-Layer Low-Loss Megtron PCB',
    chipset: 'Blackwell GB203-400',
    gpuDesignator: 'GB203_5080',
    gpuDieName: 'GB203 Blackwell Silicon (10,752 CUDA / DLSS 4)',
    gpuSummary: 'Full GB203 die with 84 SMs, 4th-gen RT cores, and 5th-gen FP4 Tensor engines.',
    vramChipsTop: 4,
    vramChipsSide: 4,
    vramSpec: '16GB GDDR7 (30 Gbps)',
    vrmPhases: 14,
  }),
  createGpuPcbBoard({
    id: 'rtx_5070_ti_pcb',
    name: 'NVIDIA GeForce RTX 5070 Ti (Blackwell GB203)',
    subtitle: 'GB203-300 PCB — 8,960 CUDA Cores + 16GB GDDR7 (896 GB/s)',
    essentialSummary:
      'High-efficiency Blackwell GB203-300 card pairing 8,960 CUDA cores with 16GB 28 Gbps GDDR7 memory on a 256-bit bus at 300W TGP.',
    tdpPower: '300W TGP (12V-2x6)',
    tdpWatts: 300,
    peakBandwidth: '896 GB/s (256-bit GDDR7)',
    voltageRails: '+12V → 0.85V NVVDD / 1.15V FBVDD',
    formFactor: 'Compact Dual-Slot Add-in Card',
    socket: 'PCIe 5.0 x16',
    layers: '10-Layer PCB',
    chipset: 'Blackwell GB203-300',
    gpuDesignator: 'GB203_5070TI',
    gpuDieName: 'GB203-300 Blackwell Silicon (8,960 CUDA Cores)',
    gpuSummary: '70-SM Blackwell GPU sharing the full 256-bit GDDR7 framebuffer controller of GB203.',
    vramChipsTop: 4,
    vramChipsSide: 4,
    vramSpec: '16GB GDDR7 (28 Gbps)',
    vrmPhases: 12,
  }),
  createGpuPcbBoard({
    id: 'rx_9070_xt_pcb',
    name: 'AMD Radeon RX 9070 XT (RDNA 4 Navi 48)',
    subtitle: 'Navi 48 XTX Monolithic 4nm PCB — 64 CUs + 16GB GDDR6 + FSR 4',
    essentialSummary:
      'AMD RDNA 4 flagship returning to a monolithic TSMC 4nm Navi 48 die (64 CUs, 128 2nd-gen AI accelerators, 64MB Infinity Cache) with 16GB GDDR6 over PCIe 5.0 x16.',
    tdpPower: '304W TBP (Dual 8-Pin PCIe)',
    tdpWatts: 304,
    peakBandwidth: '640 GB/s GDDR6 + 64MB Infinity Cache',
    voltageRails: '+12V → 0.88V VDD_GFX / 1.35V GDDR6',
    formFactor: 'Standard ATX Reference Card',
    socket: 'PCIe 5.0 x16',
    layers: '12-Layer Low-Loss PCB',
    chipset: 'RDNA 4 Navi 48 XTX',
    gpuDesignator: 'NAVI48_XT',
    gpuDieName: 'Navi 48 XTX Monolithic Die (64 RDNA4 CUs / 4096 Shaders)',
    gpuSummary: 'Doubled Ray-Tracing throughput per CU and dedicated FP8/INT8 Matrix AI accelerators for FSR 4.',
    vramChipsTop: 4,
    vramChipsSide: 4,
    vramSpec: '16GB GDDR6 (20 Gbps)',
    vrmPhases: 12,
  }),
  createGpuPcbBoard({
    id: 'blackwell_gb10_gpu',
    name: 'NVIDIA Blackwell GB10 Tensor GPU (DGX Spark)',
    subtitle: '1 PFLOP Sparse FP4 AI Accelerator Tile via NVLink-C2C',
    essentialSummary:
      'Integrated Blackwell GPU chiplet paired inside NVIDIA DGX Spark, featuring 6,144 CUDA cores and 5th-gen FP4 Tensor engines sharing 128GB LPDDR5X.',
    tdpPower: '75W GPU Tile Share',
    tdpWatts: 75,
    peakBandwidth: '273 GB/s Coherent + 1 PFLOP FP4',
    voltageRails: '0.78V VDD_TENSOR / 1.05V LPDDR5X',
    formFactor: 'GB10 CoWoS-S GPU Chiplet',
    socket: 'NVLink-C2C (DGX Spark)',
    layers: 'CoWoS-S Silicon Interposer',
    chipset: 'Blackwell GB10 Tensor Architecture',
    gpuDesignator: 'GB10_BLACKWELL',
    gpuDieName: 'Blackwell GB10 Tensor Silicon (1 PFLOP FP4)',
    gpuSummary: 'Purpose-built Blackwell die for local 70B–200B parameter quantization & PyTorch fine-tuning.',
    vramChipsTop: 4,
    vramChipsSide: 2,
    vramSpec: 'Shared 128GB LPDDR5X Pool',
    vrmPhases: 8,
  }),

  // ======================== RAM & NVME CAPACITY VARIANTS ========================
  createRamModuleBoard({
    id: 'lpddr5x_128g_unified',
    name: '128GB LPDDR5X-9400 Unified Memory (DGX Spark)',
    subtitle: '256-Bit Coherent CPU+GPU Shared Memory Array (128 GB)',
    essentialSummary:
      'High-capacity 128 GB LPDDR5X-9400 unified memory bank soldered directly next to the GB10 Superchip for zero-copy 200B LLM weights.',
    tdpPower: '18W Combined Array Load',
    tdpWatts: 18,
    ramCapacityGb: 128,
    peakBandwidth: '273 GB/s Unified Bandwidth',
    voltageRails: '1.05V VDD2 / 0.50V VDDQ',
    formFactor: '256-Bit Coherent BGA Array',
    socket: 'GB10 Unified LPDDR5X',
    chipset: '16× Octa-Die LPDDR5X-9400',
    icLabel: 'LPDDR5X-9400 128GB',
  }),
  createRamModuleBoard({
    id: 'ddr5_64g_udimm',
    name: 'DDR5-6400 UDIMM 64GB PCB (High-Density)',
    subtitle: '288-Pin 64GB Unbuffered Dual-Subchannel DDR5 Module',
    essentialSummary:
      'High-capacity 64 GB DDR5-6400 desktop DIMM built with 32Gbit monolithic DRAM dies and on-board 5V-to-1.1V PMIC regulation.',
    tdpPower: '~8W per 64GB Module',
    tdpWatts: 8,
    ramCapacityGb: 64,
    peakBandwidth: '51.2 GB/s per DIMM (102.4 GB/s Dual-Ch)',
    voltageRails: '5V Input → 1.1V VDD / 1.8V VPP',
    formFactor: '288-Pin DDR5 UDIMM (133.35 mm)',
    socket: '288-Pin DDR5 DIMM',
    chipset: 'Dual 32-bit Subchannels + On-DIMM PMIC',
    icLabel: 'DDR5-6400 32Gb IC',
  }),
  createRamModuleBoard({
    id: 'ddr4_32g_udimm',
    name: 'DDR4-3600 UDIMM 32GB PCB',
    subtitle: '288-Pin Dual-Rank 32GB DDR4 Workstation/Gaming DIMM',
    essentialSummary:
      'Dual-rank 32 GB DDR4-3600 desktop DIMM enabling 64GB–128GB capacity upgrades on AM4 B550 motherboards.',
    tdpPower: '~5W per 32GB Module',
    tdpWatts: 5,
    ramCapacityGb: 32,
    peakBandwidth: '28.8 GB/s per DIMM (57.6 GB/s Dual-Ch)',
    voltageRails: '1.35V VDDQ / 2.5V VPP',
    formFactor: '288-Pin DDR4 UDIMM',
    socket: '288-Pin DDR4 DIMM',
    chipset: '16× 16Gb Dual-Rank DDR4',
    icLabel: 'DDR4-3600 16Gb IC',
  }),
  createNvme2280Board({
    id: 'pcie5_nvme_4tb_2280',
    name: 'PCIe 5.0 x4 4TB M.2 2280 NVMe SSD (Gen5)',
    subtitle: '14.8 GB/s 4TB Enterprise/Creator Gen5 M.2 SSD',
    essentialSummary:
      'High-capacity 4 TB PCIe 5.0 x4 M.2 2280 SSD pairing 4GB LPDDR4 DRAM cache with 232-layer high-density 3D TLC NAND.',
    tdpPower: '12.0W Peak Load',
    tdpWatts: 12,
    storageCapacityGb: 4000,
    peakBandwidth: '14.8 GB/s Read / 13.4 GB/s Write',
    voltageRails: '3.3V Input → 0.85V Core / 1.2V Flash',
    socket: 'M.2 M-Key PCIe 5.0 x4',
    chipset: 'Gen5 8-Ch Controller + 4TB 3D TLC NAND',
    controllerName: 'Gen5 8-Channel NVMe 2.0 Controller (6nm)',
    nandSpec: '4TB 232-Layer 3D TLC NAND',
    dramSpec: 'LPDDR4-4266 4GB DRAM Cache',
    busBw: '15.8 GB/s PCIe 5.0 x4',
  }),
  createNvme2280Board({
    id: 'pcie4_nvme_4tb_2280',
    name: 'PCIe 4.0 x4 4TB M.2 2280 NVMe SSD (Gen4)',
    subtitle: '7.4 GB/s 4TB High-Capacity M.2 NVMe Storage',
    essentialSummary:
      'Cool-running 4 TB PCIe 4.0 x4 M.2 2280 NVMe SSD ideal for large workstation datasets, AI checkpoints, and dual-slot laptops.',
    tdpPower: '8.0W Peak Load',
    tdpWatts: 8,
    storageCapacityGb: 4000,
    peakBandwidth: '7.4 GB/s Read / 6.8 GB/s Write',
    voltageRails: '3.3V Input → 0.85V Core / 1.2V Flash',
    socket: 'M.2 M-Key PCIe 4.0 x4',
    chipset: 'Gen4 8-Ch Controller + 4TB 3D TLC NAND',
    controllerName: 'Gen4 8-Channel NVMe Controller (12nm)',
    nandSpec: '4TB 176-Layer 3D TLC NAND',
    dramSpec: 'DDR4 4GB DRAM Cache',
    busBw: '7.88 GB/s PCIe 4.0 x4',
  }),
];
