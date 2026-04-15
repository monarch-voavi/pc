export type ComponentCategory =
  | 'cpu'
  | 'motherboard'
  | 'gpu'
  | 'ram'
  | 'storage'
  | 'case'
  | 'cooling';

export type SocketType = 'AM5' | 'LGA1700' | 'LGA1851';
export type FormFactor = 'ATX' | 'mATX' | 'ITX';
export type RamType = 'DDR4' | 'DDR5';
export type CoolingType = 'air' | 'aio';

export interface CPUSpec {
  socket: SocketType;
  tdp: number;
  cores: number;
  threads: number;
  baseClock: number;
  boostClock: number;
  supportedRam: RamType[];
}

export interface MotherboardSpec {
  socket: SocketType;
  formFactor: FormFactor;
  ramType: RamType;
  maxRamSlots: number;
}

export interface GPUSpec {
  vram: number;
  tdp: number;
  length: number;
}

export interface RAMSpec {
  type: RamType;
  speed: number;
  capacity: number;
  modules: number;
}

export interface StorageSpec {
  type: 'NVMe' | 'SATA SSD' | 'HDD';
  capacity: number;
  readSpeed: number;
}

export interface CaseSpec {
  formFactors: FormFactor[];
  maxGpuLength: number;
  maxCoolerHeight: number;
  aioSupport: ('120' | '240' | '280' | '360')[];
}

export interface CoolingSpec {
  type: CoolingType;
  tdpSupport: number;
  height?: number;
  radiatorSize?: '120' | '240' | '280' | '360';
}

export type ComponentSpec =
  | CPUSpec
  | MotherboardSpec
  | GPUSpec
  | RAMSpec
  | StorageSpec
  | CaseSpec
  | CoolingSpec;

export interface PCComponent {
  id: string;
  category: ComponentCategory;
  name: string;
  brand: string;
  price: number;
  image: string;
  specs: ComponentSpec;
  badge?: string;
}

export interface CompatibilityIssue {
  message: string;
  severity: 'error' | 'warning';
  affectedCategories: ComponentCategory[];
}

export interface BuildState {
  cpu: PCComponent | null;
  motherboard: PCComponent | null;
  gpu: PCComponent | null;
  ram: PCComponent | null;
  storage: PCComponent | null;
  case: PCComponent | null;
  cooling: PCComponent | null;
}
