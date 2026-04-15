import { create } from 'zustand';
import { BuildState, ComponentCategory, PCComponent } from '../types';
import { getCompatibilityIssues } from '../utils/compatibility';

export type StepId = ComponentCategory;

export const STEPS: { id: StepId; label: string; shortLabel: string }[] = [
  { id: 'cpu', label: 'Processor', shortLabel: 'CPU' },
  { id: 'motherboard', label: 'Motherboard', shortLabel: 'MOBO' },
  { id: 'gpu', label: 'Graphics Card', shortLabel: 'GPU' },
  { id: 'ram', label: 'Memory', shortLabel: 'RAM' },
  { id: 'storage', label: 'Storage', shortLabel: 'SSD/HDD' },
  { id: 'case', label: 'Case', shortLabel: 'CASE' },
  { id: 'cooling', label: 'Cooling', shortLabel: 'COOLING' },
];

interface ConfigStore {
  build: BuildState;
  activeStep: StepId;
  setActiveStep: (step: StepId) => void;
  selectComponent: (component: PCComponent) => void;
  removeComponent: (category: ComponentCategory) => void;
  resetBuild: () => void;
  totalPrice: () => number;
  completedSteps: () => StepId[];
  hasErrors: () => boolean;
}

const emptyBuild: BuildState = {
  cpu: null,
  motherboard: null,
  gpu: null,
  ram: null,
  storage: null,
  case: null,
  cooling: null,
};

export const useConfigStore = create<ConfigStore>((set, get) => ({
  build: { ...emptyBuild },
  activeStep: 'cpu',

  setActiveStep: (step) => set({ activeStep: step }),

  selectComponent: (component) =>
    set((state) => ({
      build: { ...state.build, [component.category]: component },
    })),

  removeComponent: (category) =>
    set((state) => ({
      build: { ...state.build, [category]: null },
    })),

  resetBuild: () => set({ build: { ...emptyBuild }, activeStep: 'cpu' }),

  totalPrice: () => {
    const { build } = get();
    return Object.values(build).reduce(
      (sum, c) => sum + (c ? c.price : 0),
      0,
    );
  },

  completedSteps: () => {
    const { build } = get();
    return STEPS.filter((s) => build[s.id] !== null).map((s) => s.id);
  },

  hasErrors: () => {
    const { build } = get();
    return getCompatibilityIssues(build).some((i) => i.severity === 'error');
  },
}));
