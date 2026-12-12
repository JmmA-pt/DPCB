import type { HardwareBoard } from '../types';
import { createDesktopCpuBoard, createGpuPcbBoard, createRamModuleBoard } from './catalog2025';

function cloneZ390FromB550(baseBoards: HardwareBoard[]): HardwareBoard {
  const template = baseBoards.find((b) => b.id === 'b550_ddr4_atx');
  if (!template) {
    throw new Error('Expected base motherboard b550_ddr4_atx to build z390_ddr4_atx');
  }
  const cloned = JSON.parse(JSON.stringify(template)) as HardwareBoard;
  cloned.id = 'z390_ddr4_atx';
  cloned.name = 'Z390-PRO DDR4 ATX (2018 Coffee Lake)';
  cloned.subtitle = 'Intel LGA 1151v2 Coffee Lake ATX + Dual-Ch DDR4';
  cloned.essentialSummary =
    '2018–2019 mainstream Intel ATX architecture pairing LGA 1151v2 CPUs (Core i9-9900K) with 12-phase VRM, dual-channel DDR4, PCIe 3.0 x16 graphics, and M.2 NVMe via Z390 PCH.';
  cloned.tdpPower = '165W Peak CPU / 300W EPS';
  cloned.peakBandwidth = '32 GB/s PCIe 3 + 42.6 GB/s DDR4';
  cloned.socket = 'LGA 1151v2 (8th/9th Gen)';
  cloned.layers = '6-Layer FR-4 ATX';
  cloned.chipset = 'Intel Z390 PCH';
  cloned.tdpWatts = 40;
  cloned.compat = {
    cpus: ['core_i9_9900k_cpu'],
    gpus: [
      'rtx_2080_ti_pcb',
      'rtx_3090_pcb',
      'rx_6800_xt_pcb',
      'rtx_4070s_pcb',
      'arc_b580_pcb',
      'rtx_5060_ti_pcb',
    ],
    rams: ['ddr4_udimm', 'ddr4_32g_udimm'],
    nvmes: ['pcie4_nvme_2280', 'pcie3_nvme_2280'],
    socketLabel: 'LGA 1151v2 (8th/9th Gen)',
    gpuSlotLabel: 'PCIe 3.0 x16',
    ramSlotLabel: '288-Pin DDR4 UDIMM',
    nvmeSlotLabel: 'M.2 PCIe 3.0 x4',
  };
  cloned.components = cloned.components.map((c) => ({
    ...c,
    name: c.name
      .replace(/Socket AM4 \(PGA 1331\)/g, 'LGA 1151 CPU Socket')
      .replace(/AMD B550 Promontory Chipset/g, 'Intel Z390 PCH Chipset')
      .replace(/AM4 Rear I\/O/g, 'LGA1151 Rear I/O')
      .replace(/PCIe 4\.0/g, 'PCIe 3.0'),
    summary: c.summary.replace(/AM4/g, 'LGA 1151').replace(/B550/g, 'Z390').replace(/PCIe 4\.0/g, 'PCIe 3.0'),
  }));
  cloned.traces = cloned.traces.map((t) => ({
    ...t,
    name: t.name.replace(/AM4/g, 'LGA1151').replace(/B550/g, 'Z390').replace(/PCIe 4\.0/g, 'PCIe 3.0'),
    description: t.description.replace(/AM4/g, 'LGA1151').replace(/B550/g, 'Z390'),
  }));
  return cloned;
}

export function buildEra2015To2026Boards(baseBoards: HardwareBoard[]): HardwareBoard[] {
  const z390Board = cloneZ390FromB550(baseBoards);

  const gpuBoards: HardwareBoard[] = [
    createGpuPcbBoard({
      id: 'rtx_2080_ti_pcb',
      name: 'NVIDIA GeForce RTX 2080 Ti (2018 Turing)',
      subtitle: '12nm TU102 • First Hardware Ray Tracing + Tensor Cores',
      essentialSummary:
        'Landmark 2018 Turing architecture introducing dedicated RT & Tensor AI cores on a massive 754 mm² TU102 die paired with 11GB GDDR6 and a 13+3-phase iMON DrMOS VRM.',
      tdpPower: '260W TDP (Dual 8-Pin +12V)',
      tdpWatts: 260,
      peakBandwidth: '616 GB/s GDDR6 + NVLink',
      voltageRails: '+12V / 0.95V NVVDD / 1.35V GDDR6',
      formFactor: 'Dual-Slot Reference (267 mm)',
      socket: 'PCIe 3.0 x16',
      layers: '12-Layer Turing Reference PCB',
      chipset: 'Turing TU102 (12nm FFN)',
      gpuDesignator: 'TU102',
      gpuDieName: 'TU102-300A Turing Silicon (4,352 CUDA / 68 RT)',
      gpuSummary: '754 mm² near-reticle-limit 12nm die launching hardware DLSS & real-time ray tracing.',
      vramChipsTop: 6,
      vramChipsSide: 5,
      vramSpec: '11GB GDDR6 (14 Gbps)',
      vrmPhases: 13,
    }),
    createGpuPcbBoard({
      id: 'rtx_3090_pcb',
      name: 'NVIDIA GeForce RTX 3090 (2020 Ampere)',
      subtitle: '8nm GA102 • 384-Bit 24GB Double-Sided GDDR6X',
      essentialSummary:
        '2020 Ampere powerhouse packing 24× 1GB GDDR6X PAM4 modules (front and back) for 936 GB/s VRAM bandwidth, 10,496 CUDA cores, and an 18-phase VRM for 350W transient loads.',
      tdpPower: '350W TDP (12-Pin MicroFit / Dual 8-Pin)',
      tdpWatts: 350,
      peakBandwidth: '936 GB/s GDDR6X + PCIe 4.0 x16',
      voltageRails: '+12V / 0.95V NVVDD / 1.35V GDDR6X',
      formFactor: 'Triple-Slot Dual-Flow PCB',
      socket: 'PCIe 4.0 x16',
      layers: '12-Layer High-Current Copper PCB',
      chipset: 'Ampere GA102 (8nm Samsung)',
      gpuDesignator: 'GA102',
      gpuDieName: 'GA102-300 Ampere Die (10,496 CUDA / 328 Tensor)',
      gpuSummary: '628 mm² Samsung 8nm silicon driving dual-FP32 SM pipelines and 24GB AI/creator memory.',
      vramChipsTop: 6,
      vramChipsSide: 6,
      vramSpec: '24GB GDDR6X (19.5 Gbps)',
      vrmPhases: 18,
    }),
    createGpuPcbBoard({
      id: 'rx_6800_xt_pcb',
      name: 'AMD Radeon RX 6800 XT (2020 RDNA 2)',
      subtitle: '7nm Navi 21 • 16GB GDDR6 + 128MB Infinity Cache',
      essentialSummary:
        '2020 RDNA 2 flagship combining 72 Compute Units on TSMC N7 with 128 MB of high-density on-die SRAM Infinity Cache to amplify effective 256-bit GDDR6 bandwidth past 1.6 TB/s.',
      tdpPower: '300W TBP (Dual 8-Pin +12V)',
      tdpWatts: 300,
      peakBandwidth: '512 GB/s GDDR6 + 128MB Infinity Cache',
      voltageRails: '+12V / 1.0V VDDCR_GFX / 1.35V GDDR6',
      formFactor: '2.5-Slot Reference PCB (267 mm)',
      socket: 'PCIe 4.0 x16',
      layers: '12-Layer Low-Loss FR-4 PCB',
      chipset: 'RDNA 2 Navi 21 XT (7nm)',
      gpuDesignator: 'NAVI21',
      gpuDieName: 'Navi 21 XT Monolithic Die (72 CUs / 128MB L3)',
      gpuSummary: '520 mm² TSMC 7nm monolithic GPU introducing Infinity Cache and DirectX 12 Ultimate Ray Accelerators.',
      vramChipsTop: 5,
      vramChipsSide: 3,
      vramSpec: '16GB GDDR6 (16 Gbps)',
      vrmPhases: 15,
    }),
    createGpuPcbBoard({
      id: 'arc_b580_pcb',
      name: 'Intel Arc B580 (2024/2025 Battlemage)',
      subtitle: '4nm BMG-G21 • 12GB GDDR6 + 20 Xe2 Cores',
      essentialSummary:
        '2024–2025 Intel Battlemage GPU built on TSMC N5/N4 with 20 second-gen Xe2 cores, 160 XMX AI engines, a 192-bit 12GB GDDR6 framebuffer, and PCIe 4.0 x8 host interface.',
      tdpPower: '190W TBP (Single 8-Pin +12V)',
      tdpWatts: 190,
      peakBandwidth: '456 GB/s GDDR6 + PCIe 4.0 x8',
      voltageRails: '+12V / 0.85V VCC_GT / 1.35V GDDR6',
      formFactor: 'Dual-Slot Compact PCB',
      socket: 'PCIe 4.0 x8 (x16 Mech)',
      layers: '10-Layer Compact PCB',
      chipset: 'Battlemage BMG-G21 (TSMC 4nm)',
      gpuDesignator: 'BMG-G21',
      gpuDieName: 'BMG-G21 Xe2-HPG Silicon (20 Xe2 / 160 XMX)',
      gpuSummary: '272 mm² TSMC 4nm die delivering strong 1440p raster, XeSS 2 Frame Gen, and dual AV1 encoders.',
      vramChipsTop: 4,
      vramChipsSide: 2,
      vramSpec: '12GB GDDR6 (19 Gbps)',
      vrmPhases: 10,
    }),
    createGpuPcbBoard({
      id: 'rtx_5060_ti_pcb',
      name: 'NVIDIA GeForce RTX 5060 Ti 16GB (2025 Blackwell)',
      subtitle: '4nm GB206 • 128-Bit GDDR7 + PCIe 5.0',
      essentialSummary:
        '2025–present mainstream Blackwell GPU leveraging 28 Gbps PAM3 GDDR7 across a lean 128-bit PCB with clamshell 16GB capacity, FP4 DLSS 4 Multi-Frame Gen, and compact 180W VRM.',
      tdpPower: '180W TGP (Single 8-Pin / 12V-2x6)',
      tdpWatts: 180,
      peakBandwidth: '448 GB/s GDDR7 + PCIe 5.0',
      voltageRails: '+12V / 0.85V NVVDD / 1.2V GDDR7',
      formFactor: 'Short Compact Dual-Slot PCB',
      socket: 'PCIe 5.0 x8 (x16 Mech)',
      layers: '10-Layer Low-Loss PCB',
      chipset: 'Blackwell GB206 (TSMC 4N)',
      gpuDesignator: 'GB206',
      gpuDieName: 'GB206-300 Blackwell Silicon (4,608 CUDA / 5th Gen Tensor)',
      gpuSummary: 'Compact 4nm Blackwell die scaling 16GB GDDR7 bandwidth cleanly on a tight low-power footprint.',
      vramChipsTop: 4,
      vramChipsSide: 4,
      vramSpec: '16GB GDDR7 (28 Gbps)',
      vrmPhases: 9,
    }),
  ];

  const cpuBoards: HardwareBoard[] = [
    createDesktopCpuBoard({
      id: 'core_i9_9900k_cpu',
      name: 'Core i9-9900K (2018 Coffee Lake Refresh)',
      subtitle: '14nm++ 8-Core 5.0 GHz Boost • Soldered IHS LGA 1151',
      essentialSummary:
        '2018 milestone processor bringing 8 cores / 16 threads and 5.0 GHz stock boost clocks to mainstream LGA 1151 motherboards with Solder Thermal Interface Material (STIM).',
      tdpPower: '95W TDP / 165W PL2',
      tdpWatts: 135,
      peakBandwidth: '42.6 GB/s DDR4-2666+ + PCIe 3.0',
      voltageRails: '1.28V VCore / 1.1V VCCIO',
      formFactor: '37.5 × 37.5 mm LGA 1151 Package',
      socket: 'LGA 1151',
      layers: '10-Layer Coffee Lake Substrate',
      chipset: '14nm++ Coffee Lake-R (8C / 16T)',
      dieALabel: 'RING_8C',
      dieAName: '8× 14nm++ Skylake-Deriv Cores + 16MB Shared L3',
      dieASummary: 'High-clock 14nm++ monolithic 8-core ring die achieving the first mainstream 5.0 GHz all-core milestones.',
      dieBLabel: 'IMC_UHD',
      dieBName: 'UHD 630 iGPU + Dual-Ch DDR4 + DMI 3.0 x4',
      dieBSummary: 'Low-latency dual-channel DDR4 IMC and 16 CPU PCIe 3.0 lanes.',
      padRightLabel: 'LGA1151 PCIe 3.0 + Z390 DMI Pads',
    }),
    createDesktopCpuBoard({
      id: 'ryzen9_5950x_cpu',
      name: 'AMD Ryzen 9 5950X (2020 Zen 3 16-Core AM4)',
      subtitle: '7nm Dual-CCD • Unified 8-Core L3 + 12nm AM4 cIOD',
      essentialSummary:
        '2020 AM4 pinnacle packing 16 Zen 3 cores across two 7nm 8-core CCDs (64MB L3 total) onto existing DDR4 motherboards with only 105W–142W PPT.',
      tdpPower: '105W TDP / 142W PPT',
      tdpWatts: 142,
      peakBandwidth: '51.2 GB/s DDR4-3200+ + PCIe 4.0',
      voltageRails: '1.25V VCore / 1.1V SoC',
      formFactor: '40 × 40 mm AM4 PGA 1331',
      socket: 'AM4 (PGA 1331)',
      layers: '10-Layer AM4 Chiplet Substrate',
      chipset: '7nm Zen 3 Vermeer (16C / 32T)',
      dieALabel: '2x_CCD',
      dieAName: 'Dual TSMC 7nm Zen 3 CCDs (16C / 64MB L3)',
      dieASummary: 'Unified 8-core CCX topology eliminated cross-CCX latency while scaling up to 4.9 GHz.',
      dieBLabel: '12nm_IOD',
      dieBName: '12nm cIOD (Dual DDR4 + 24× PCIe 4.0 Lanes)',
      dieBSummary: 'Proven 12nm GlobalFoundries I/O die preserving seamless AM4 backward compatibility.',
      padRightLabel: 'AM4 PCIe 4.0 + Infinity Fabric Pins',
    }),
    createDesktopCpuBoard({
      id: 'core_i9_13900k_cpu',
      name: 'Core i9-13900K (2022 Raptor Lake LGA 1700)',
      subtitle: 'Intel 7 Hybrid • 8 P-Cores + 16 E-Cores (24C / 32T)',
      essentialSummary:
        '2022 high-frequency hybrid desktop processor pairing 8 Raptor Cove P-Cores (5.8 GHz) with 16 Gracemont E-Cores and 36MB L3 on Intel 7 (10nm Enhanced SuperFin) lithography.',
      tdpPower: '125W PBP / 253W MTP',
      tdpWatts: 253,
      peakBandwidth: '89.6 GB/s DDR5-5600 + 20× PCIe',
      voltageRails: '1.35V VCore / 1.15V VCCSA',
      formFactor: '45 × 37.5 mm LGA 1700',
      socket: 'LGA 1700',
      layers: '12-Layer High-Current Substrate',
      chipset: 'Intel 7 Raptor Lake-S (24C / 32T)',
      dieALabel: 'P_E_ARRAY',
      dieAName: '8× Raptor Cove P-Cores + 4× Quad E-Core Clusters',
      dieASummary: 'High-clock Intel 7 compute array scaled up with enlarged 2MB per P-core L2 caches.',
      dieBLabel: 'IMC_PCIE5',
      dieBName: 'UHD 770 + DDR5/DDR4 IMC + 16× PCIe 5.0 Lanes',
      dieBSummary: 'Dual-memory-standard controller supporting either DDR5 or DDR4 motherboards.',
      padRightLabel: 'LGA1700 PCIe 5.0 + DMI 4.0 x8 Pads',
    }),
    createDesktopCpuBoard({
      id: 'ryzen5_9600x_cpu',
      name: 'AMD Ryzen 5 9600X (2024–Present Zen 5 AM5)',
      subtitle: '4nm TSMC N4P 6-Core • High-Efficiency 65W Desktop CPU',
      essentialSummary:
        'Current-gen 2024–2026 mainstream AM5 processor combining a single 4nm Zen 5 CCD (6 cores / 12 threads, full-width 512-bit AVX-512) with a 6nm PCIe 5.0 / DDR5 I/O die at just 65W.',
      tdpPower: '65W TDP / 88W PPT',
      tdpWatts: 88,
      peakBandwidth: '89.6 GB/s DDR5-5600+ + PCIe 5.0',
      voltageRails: '1.15V VCore / 1.1V SoC',
      formFactor: '45 × 45 mm AM5 LGA 1718',
      socket: 'AM5 / LGA 1718',
      layers: '10-Layer AM5 Chiplet Substrate',
      chipset: '4nm Zen 5 Granite Ridge (6C / 12T)',
      dieALabel: 'CCD_4NM',
      dieAName: 'Single 4nm Zen 5 CCD (6C / 32MB L3 / Full AVX-512)',
      dieASummary: 'Wider front-end branch prediction and dual-pipe 512-bit vector execution at ultra-low power.',
      dieBLabel: '6nm_IOD',
      dieBName: '6nm AM5 I/O Die (Dual DDR5 + 28× PCIe 5.0 + RDNA2 iGPU)',
      dieBSummary: 'Includes integrated RDNA2 display graphics, USB4 routing, and 28 PCIe 5.0 lanes.',
      padRightLabel: 'AM5 LGA1718 PCIe 5.0 Pads',
    }),
  ];

  const mobileBoards: HardwareBoard[] = [
    createRamModuleBoard({
      id: 'ddr4_sodimm_mobile',
      platform: 'mobile',
      name: 'DDR4-3200 SO-DIMM 16GB (2018–2022 Laptop)',
      subtitle: '1.2V 260-Pin Compact Mobile Memory Module (69.6 mm)',
      essentialSummary:
        'Mainstream 2018–2022 laptop memory standard operating at 1.2V with 8× FBGA DDR4 ICs and motherboard-supplied VDDQ/VTT regulation.',
      tdpPower: '3.5W Module Peak',
      tdpWatts: 4,
      ramCapacityGb: 16,
      peakBandwidth: '25.6 GB/s (PC4-25600)',
      voltageRails: '1.2V VDD / 2.5V VPP',
      formFactor: 'SO-DIMM (69.6 × 30 mm)',
      socket: '260-Pin DDR4 SO-DIMM',
      chipset: 'DDR4-3200 CL22 1Rx8',
      icLabel: 'DDR4-3200 16Gb',
    }),
    createDesktopCpuBoard({
      id: 'ryzen_z1_extreme_apu',
      platform: 'mobile',
      name: 'Ryzen Z1 Extreme (2023–Present Handheld APU)',
      subtitle: '4nm Monolithic Phoenix • 8 Zen 4 Cores + 12 RDNA 3 CUs',
      essentialSummary:
        '2023–present portable gaming console & handheld APU integrating 8 Zen 4 CPU cores, a 12-CU RDNA 3 GPU, and XDNA NPU into one 15W–30W monolithic 4nm silicon die.',
      tdpPower: '9W–30W Configurable APU',
      tdpWatts: 25,
      peakBandwidth: '120 GB/s Quad-Ch LPDDR5X-7500',
      voltageRails: '0.75–1.15V VDDCR_GFX / VDDCR_CPU',
      formFactor: '25 × 40 mm FP8 BGA Package',
      socket: 'FP8 Mobile BGA',
      layers: '12-Layer High-Density BGA Substrate',
      chipset: '4nm Phoenix APU (8C CPU + 12CU GPU)',
      dieALabel: 'ZEN4_RDNA3',
      dieAName: '8× Zen 4 CPU Cores + 12-CU RDNA 3 iGPU',
      dieASummary: 'Unified 178 mm² monolithic TSMC 4nm die eliminating chiplet I/O standby overhead for battery gaming.',
      dieBLabel: 'LPDDR5X_IO',
      dieBName: 'Quad-Ch LPDDR5X PHY + XDNA NPU + PCIe 4.0 (M.2 2230)',
      dieBSummary: '128-bit high-speed LPDDR5X memory interface shared coherently between CPU and RDNA 3 shaders.',
      padRightLabel: 'FP8 BGA DisplayPort / USB4 / NVMe Balls',
    }),
    createDesktopCpuBoard({
      id: 'apple_a14_soc',
      platform: 'mobile',
      name: 'Apple A14 Bionic (2020 5nm Smartphone SoC)',
      subtitle: 'TSMC N5 • First Commercial 5nm Silicon (11.8B Transistors)',
      essentialSummary:
        'Landmark 2020 mobile SoC pioneering TSMC 5nm EUV lithography with 11.8 billion transistors, 2 Firestorm + 4 Icestorm cores, 16-core Neural Engine, and InFO-PoP DRAM.',
      tdpPower: '5W–7W Sustained Mobile',
      tdpWatts: 6,
      peakBandwidth: '34.1 GB/s LPDDR4X PoP',
      voltageRails: '0.65–1.05V SoC Domains',
      formFactor: '14 × 15 mm InFO-PoP BGA',
      socket: 'InFO-PoP Logic Board BGA',
      layers: 'SLP Interposer + Top PoP Pads',
      chipset: '5nm EUV (2P + 4E + 4-Core GPU + NPU)',
      dieALabel: 'A14_CORE',
      dieAName: '2× Firestorm + 4× Icestorm + 16-Core Neural Engine',
      dieASummary: '88 mm² 5nm EUV die marking the industry shift from DUV to high-density Extreme Ultraviolet smartphones.',
      dieBLabel: 'POP_MEM_IO',
      dieBName: '4-Core TBDR GPU + Top InFO-PoP DRAM Interface + NVMe',
      dieBSummary: 'High-speed unified system cache & vertical Package-on-Package memory vias.',
      padRightLabel: 'SLP Board Display / 5G RF / UFS-NVMe Balls',
    }),
  ];

  return [z390Board, ...gpuBoards, ...cpuBoards, ...mobileBoards];
}
