import type { CompatSpec, HardwareBoard } from '../types';
import { BASE_BOARDS } from './baseBoards';
import { CATALOG_2025_BOARDS } from './catalog2025';
import { buildEra2015To2026Boards } from './era2015To2026';
import { EXTRA_BOARDS } from './extraBoards';

interface BoardMetricPatch {
  tdpWatts?: number;
  ramCapacityGb?: number;
  storageCapacityGb?: number;
}

const BOARD_METRICS: Record<string, BoardMetricPatch> = {
  // Base Board Power Overhead (Chipset + VRM Losses + Fans/NIC/USB)
  x870e_atx: { tdpWatts: 55 },
  b760m_matx: { tdpWatts: 45 },
  b650i_itx: { tdpWatts: 40 },
  b550_ddr4_atx: { tdpWatts: 40 },
  z97_ddr3_atx: { tdpWatts: 38 },
  epyc_2p_eatx: { tdpWatts: 95 },
  zenbook_mobile_pcb: { tdpWatts: 15 },
  smartphone_mainboard: { tdpWatts: 3 },
  handheld_tablet_pcb: { tdpWatts: 8 },

  // GPUs
  rtx_5090_pcb: { tdpWatts: 575 },
  rx_7900_xtx_pcb: { tdpWatts: 355 },
  rtx_4070s_pcb: { tdpWatts: 220 },
  h100_sxm_gpu: { tdpWatts: 700 },
  mobile_mxm_gpu: { tdpWatts: 150 },
  mobile_tbdr_gpu: { tdpWatts: 8 },

  // CPUs
  zen5_cpu_pkg: { tdpWatts: 170 },
  arl_cpu_pkg: { tdpWatts: 250 },
  r7_5800x3d_cpu: { tdpWatts: 105 },
  i7_4790k_cpu: { tdpWatts: 88 },
  tr_7995wx_cpu: { tdpWatts: 350 },
  epyc_9654_cpu: { tdpWatts: 360 },
  ryzen7_9800x3d_cpu: { tdpWatts: 120 },
  m4_max_cpu: { tdpWatts: 78 },
  snapdragon_8_soc: { tdpWatts: 10 },

  // RAM Modules (per stick / module capacity & power)
  ddr3_udimm: { tdpWatts: 4, ramCapacityGb: 8 },
  ddr3l_sodimm: { tdpWatts: 3, ramCapacityGb: 8 },
  ddr4_udimm: { tdpWatts: 4, ramCapacityGb: 16 },
  ddr4_rdimm: { tdpWatts: 8, ramCapacityGb: 64 },
  ddr5_udimm: { tdpWatts: 6, ramCapacityGb: 32 },
  ddr5_rdimm: { tdpWatts: 12, ramCapacityGb: 128 },
  ddr5_camm2_mobile: { tdpWatts: 4, ramCapacityGb: 32 },
  lpddr5x_pop_ram: { tdpWatts: 3, ramCapacityGb: 16 },

  // Storage (NVMe / UFS)
  pcie5_nvme_2280: { tdpWatts: 12, storageCapacityGb: 2000 },
  pcie4_nvme_2280: { tdpWatts: 8, storageCapacityGb: 2000 },
  pcie3_nvme_2280: { tdpWatts: 5, storageCapacityGb: 1000 },
  nvme_2230_mobile: { tdpWatts: 4, storageCapacityGb: 1000 },
  ufs4_bga_mobile: { tdpWatts: 2, storageCapacityGb: 512 },
};

const PRE_2018_IDS = new Set([
  'z97_ddr3_atx',
  'i7_4790k_cpu',
  'ddr3_udimm',
  'ddr3l_sodimm',
]);

const ERA_2018_2026_GPUS = [
  'rtx_5080_blackwell',
  'rtx_5070_ti_pcb',
  'rtx_5060_ti_pcb',
  'rx_9070_xt_pcb',
  'arc_b580_pcb',
  'rtx_3090_pcb',
  'rx_6800_xt_pcb',
  'rtx_2080_ti_pcb',
];

const MOBO_COMPAT_PATCHES: Record<
  string,
  {
    extraCpus?: string[];
    extraGpus?: string[];
    extraRams?: string[];
    nvmes: string[];
    nvmeSlotLabel: string;
  }
> = {
  x870e_atx: {
    extraCpus: ['ryzen9_9950x3d_cpu', 'ryzen7_9800x3d_cpu', 'ryzen7_7800x3d_cpu', 'ryzen5_9600x_cpu'],
    extraGpus: [...ERA_2018_2026_GPUS, 'rtx_pro_6000_blackwell'],
    extraRams: ['ddr5_64g_udimm'],
    nvmes: ['pcie5_nvme_4tb_2280', 'pcie5_nvme_2280', 'pcie4_nvme_4tb_2280', 'pcie4_nvme_2280', 'pcie3_nvme_2280'],
    nvmeSlotLabel: 'M.2 PCIe 5.0 / 4.0 x4',
  },
  b760m_matx: {
    extraCpus: ['core_i9_14900ks_cpu', 'core_i9_13900k_cpu'],
    extraGpus: ERA_2018_2026_GPUS,
    extraRams: ['ddr5_64g_udimm'],
    nvmes: ['pcie5_nvme_4tb_2280', 'pcie5_nvme_2280', 'pcie4_nvme_4tb_2280', 'pcie4_nvme_2280', 'pcie3_nvme_2280'],
    nvmeSlotLabel: 'M.2 PCIe 5.0 / 4.0 x4',
  },
  b650i_itx: {
    extraCpus: ['ryzen9_9950x3d_cpu', 'ryzen7_9800x3d_cpu', 'ryzen7_7800x3d_cpu', 'ryzen5_9600x_cpu'],
    extraGpus: ERA_2018_2026_GPUS,
    extraRams: ['ddr5_64g_udimm'],
    nvmes: ['pcie5_nvme_4tb_2280', 'pcie5_nvme_2280', 'pcie4_nvme_4tb_2280', 'pcie4_nvme_2280', 'pcie3_nvme_2280'],
    nvmeSlotLabel: 'M.2 PCIe 5.0 x4',
  },
  b550_ddr4_atx: {
    extraCpus: ['ryzen9_5950x_cpu', 'ryzen7_5700x3d_cpu'],
    extraGpus: ERA_2018_2026_GPUS,
    extraRams: ['ddr4_32g_udimm'],
    nvmes: ['pcie4_nvme_4tb_2280', 'pcie4_nvme_2280', 'pcie3_nvme_2280'],
    nvmeSlotLabel: 'M.2 PCIe 4.0 / 3.0 x4',
  },
  z390_ddr4_atx: {
    extraCpus: ['core_i9_9900k_cpu'],
    extraGpus: ['rtx_2080_ti_pcb', 'rtx_3090_pcb', 'rx_6800_xt_pcb', 'arc_b580_pcb', 'rtx_5060_ti_pcb'],
    extraRams: ['ddr4_32g_udimm'],
    nvmes: ['pcie4_nvme_2280', 'pcie3_nvme_2280'],
    nvmeSlotLabel: 'M.2 PCIe 3.0 x4',
  },
  epyc_2p_eatx: {
    extraCpus: ['epyc_9755_turin_cpu', 'epyc_9654_cpu'],
    extraGpus: ['rtx_pro_6000_blackwell', 'rtx_5080_blackwell', 'rx_9070_xt_pcb', 'rtx_3090_pcb'],
    nvmes: ['pcie5_nvme_4tb_2280', 'pcie5_nvme_2280', 'pcie4_nvme_4tb_2280', 'pcie4_nvme_2280', 'pcie3_nvme_2280'],
    nvmeSlotLabel: 'M.2 NVMe Boot Mirror',
  },
  zenbook_mobile_pcb: {
    extraRams: ['ddr4_sodimm_mobile'],
    nvmes: ['pcie4_nvme_4tb_2280', 'pcie4_nvme_2280', 'pcie3_nvme_2280', 'nvme_2230_mobile'],
    nvmeSlotLabel: 'M.2 2280 NVMe PCIe 4.0',
  },
  handheld_tablet_pcb: {
    extraCpus: ['ryzen_z1_extreme_apu'],
    nvmes: ['nvme_2230_mobile'],
    nvmeSlotLabel: 'M.2 2230 NVMe PCIe 4.0',
  },
  smartphone_mainboard: {
    extraCpus: ['apple_a14_soc'],
    nvmes: ['ufs4_bga_mobile'],
    nvmeSlotLabel: 'UFS 4.0 BGA NVMe-Class',
  },
};

function uniqueOrder(items: string[]): string[] {
  return Array.from(new Set(items));
}

function enrichBoard(board: HardwareBoard): HardwareBoard {
  const metricPatch = BOARD_METRICS[board.id] || {};
  const enriched: HardwareBoard = {
    ...board,
    tdpWatts: board.tdpWatts ?? metricPatch.tdpWatts,
    ramCapacityGb: board.ramCapacityGb ?? metricPatch.ramCapacityGb,
    storageCapacityGb: board.storageCapacityGb ?? metricPatch.storageCapacityGb,
  };

  if (enriched.boardType !== 'motherboard' || !enriched.compat) {
    return enriched;
  }

  const patch = MOBO_COMPAT_PATCHES[enriched.id];
  if (!patch) {
    return enriched;
  }

  const compat: CompatSpec = {
    cpus: uniqueOrder([...(patch.extraCpus || []), ...enriched.compat.cpus]).filter((id) => !PRE_2018_IDS.has(id)),
    gpus: uniqueOrder([...enriched.compat.gpus, ...(patch.extraGpus || [])]).filter((id) => !PRE_2018_IDS.has(id)),
    rams: uniqueOrder([...enriched.compat.rams, ...(patch.extraRams || [])]).filter((id) => !PRE_2018_IDS.has(id)),
    nvmes: uniqueOrder(patch.nvmes).filter((id) => !PRE_2018_IDS.has(id)),
    socketLabel: enriched.compat.socketLabel,
    gpuSlotLabel: enriched.compat.gpuSlotLabel,
    ramSlotLabel: enriched.compat.ramSlotLabel,
    nvmeSlotLabel: patch.nvmeSlotLabel,
  };

  return { ...enriched, compat };
}

export function getBoardsCatalog(): HardwareBoard[] {
  const eraBoards = buildEra2015To2026Boards(BASE_BOARDS);
  const allRaw = [...BASE_BOARDS, ...EXTRA_BOARDS, ...CATALOG_2025_BOARDS, ...eraBoards].filter(
    (b) => !PRE_2018_IDS.has(b.id),
  );
  return allRaw.map(enrichBoard);
}
