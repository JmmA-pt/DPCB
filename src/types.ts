export type Platform = 'pc' | 'mobile';

export type BoardType = 'motherboard' | 'gpu' | 'cpu' | 'ram' | 'nvme';

export type SlotRole = 'cpu' | 'ram' | 'gpu' | 'nvme';

export type ThemeKey = 'emerald' | 'obsidian' | 'cobalt' | 'crimson' | 'blueprint';

export type BusType =
  | 'power'
  | 'memory'
  | 'pcie'
  | 'data'
  | 'storage'
  | 'clock'
  | 'control'
  | 'io'
  | 'audio';

export interface PcbBounds {
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
}

export interface PcbComponent {
  id: string;
  designator: string;
  name: string;
  category: string;
  kind: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotation?: number;
  voltage: string;
  bandwidth: string;
  pins: string;
  summary: string;
  details: Record<string, string>;
  hasHeatsink?: boolean;
  heatsinkLabel?: string;
  meta?: Record<string, unknown>;
}

export interface PcbTrace {
  id: string;
  name: string;
  busType: BusType | string;
  from: string;
  to: string;
  signalLabel: string;
  voltage: string;
  bandwidth: string;
  impedance: string;
  layer: string;
  width: number;
  paths: string[];
  vias: Array<[number, number]>;
  description: string;
}

export interface CompatSpec {
  cpus: string[];
  gpus: string[];
  rams: string[];
  nvmes: string[];
  socketLabel: string;
  gpuSlotLabel: string;
  ramSlotLabel: string;
  nvmeSlotLabel: string;
}

export interface HardwareBoard {
  id: string;
  platform: Platform;
  boardType: BoardType;
  boardTypeLabel: string;
  name: string;
  subtitle: string;
  essentialSummary: string;
  tdpPower: string;
  tdpWatts?: number;
  ramCapacityGb?: number;
  storageCapacityGb?: number;
  capacityLabel?: string;
  peakBandwidth: string;
  voltageRails: string;
  formFactor: string;
  socket: string;
  layers: string;
  chipset: string;
  width: number;
  height: number;
  pcbBounds: PcbBounds;
  audioMoat?: string | null;
  compat?: CompatSpec;
  components: PcbComponent[];
  traces: PcbTrace[];
}

export interface ThemeConfig {
  boardFill: string;
  boardEdge: string;
  silkscreen: string;
  gridStroke: string;
}

export interface SlotDescriptor {
  componentId: string;
  role: SlotRole;
  label: string;
  designator: string;
  compatLabel: string;
  options: string[];
  allowEmpty: boolean;
}

export interface AssembleState {
  moboId: string;
  slots: Record<string, string>;
  activeSlotId: string | null;
  inspectPartId: string | null;
}

export interface AppState {
  mode: 'browse' | 'assemble';
  platform: Platform;
  boardType: BoardType;
  boardId: string;
  assemble: AssembleState;
  selectedKind: 'component' | 'trace' | null;
  selectedId: string | null;
  theme: ThemeKey;
  layers: {
    xray: boolean;
    silkscreen: boolean;
    vias: boolean;
    flow: boolean;
  };
  pan: {
    x: number;
    y: number;
    scale: number;
  };
  dragging: boolean;
  dragStart: {
    x: number;
    y: number;
    panX: number;
    panY: number;
  };
  dragMoved: boolean;
}
