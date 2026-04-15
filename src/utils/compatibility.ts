import {
  BuildState,
  CompatibilityIssue,
  ComponentCategory,
  PCComponent,
  CPUSpec,
  MotherboardSpec,
  RAMSpec,
  GPUSpec,
  CaseSpec,
  CoolingSpec,
} from '../types';

export function getCompatibilityIssues(build: BuildState): CompatibilityIssue[] {
  const issues: CompatibilityIssue[] = [];

  const cpu = build.cpu;
  const mb = build.motherboard;
  const ram = build.ram;
  const gpu = build.gpu;
  const pcCase = build.case;
  const cooling = build.cooling;

  // CPU ↔ Motherboard socket
  if (cpu && mb) {
    const cpuSpec = cpu.specs as CPUSpec;
    const mbSpec = mb.specs as MotherboardSpec;
    if (cpuSpec.socket !== mbSpec.socket) {
      issues.push({
        message: `${cpu.name} uses ${cpuSpec.socket} socket, but ${mb.name} has ${mbSpec.socket}`,
        severity: 'error',
        affectedCategories: ['cpu', 'motherboard'],
      });
    }
  }

  // CPU ↔ RAM type
  if (cpu && ram) {
    const cpuSpec = cpu.specs as CPUSpec;
    const ramSpec = ram.specs as RAMSpec;
    if (!cpuSpec.supportedRam.includes(ramSpec.type)) {
      issues.push({
        message: `${cpu.name} does not support ${ramSpec.type} memory`,
        severity: 'error',
        affectedCategories: ['cpu', 'ram'],
      });
    }
  }

  // Motherboard ↔ RAM type
  if (mb && ram) {
    const mbSpec = mb.specs as MotherboardSpec;
    const ramSpec = ram.specs as RAMSpec;
    if (mbSpec.ramType !== ramSpec.type) {
      issues.push({
        message: `${mb.name} requires ${mbSpec.ramType} memory, but ${ram.name} is ${ramSpec.type}`,
        severity: 'error',
        affectedCategories: ['motherboard', 'ram'],
      });
    }
  }

  // Case ↔ Motherboard form factor
  if (pcCase && mb) {
    const caseSpec = pcCase.specs as CaseSpec;
    const mbSpec = mb.specs as MotherboardSpec;
    if (!caseSpec.formFactors.includes(mbSpec.formFactor)) {
      issues.push({
        message: `${pcCase.name} doesn't support ${mbSpec.formFactor} motherboards`,
        severity: 'error',
        affectedCategories: ['case', 'motherboard'],
      });
    }
  }

  // Case ↔ GPU length
  if (pcCase && gpu) {
    const caseSpec = pcCase.specs as CaseSpec;
    const gpuSpec = gpu.specs as GPUSpec;
    if (gpuSpec.length > caseSpec.maxGpuLength) {
      issues.push({
        message: `${gpu.name} (${gpuSpec.length}mm) is too long for ${pcCase.name} (max ${caseSpec.maxGpuLength}mm)`,
        severity: 'error',
        affectedCategories: ['case', 'gpu'],
      });
    }
  }

  // Case ↔ Cooling (AIO radiator)
  if (pcCase && cooling) {
    const caseSpec = pcCase.specs as CaseSpec;
    const coolingSpec = cooling.specs as CoolingSpec;
    if (coolingSpec.type === 'aio' && coolingSpec.radiatorSize) {
      if (!caseSpec.aioSupport.includes(coolingSpec.radiatorSize)) {
        issues.push({
          message: `${pcCase.name} doesn't support a ${coolingSpec.radiatorSize}mm AIO radiator`,
          severity: 'error',
          affectedCategories: ['case', 'cooling'],
        });
      }
    }
    // Air cooler height
    if (coolingSpec.type === 'air' && coolingSpec.height) {
      if (coolingSpec.height > caseSpec.maxCoolerHeight) {
        issues.push({
          message: `${cooling.name} (${coolingSpec.height}mm tall) exceeds ${pcCase.name}'s cooler height limit (${caseSpec.maxCoolerHeight}mm)`,
          severity: 'error',
          affectedCategories: ['case', 'cooling'],
        });
      }
    }
  }

  // Cooling TDP vs CPU TDP warning
  if (cpu && cooling) {
    const cpuSpec = cpu.specs as CPUSpec;
    const coolingSpec = cooling.specs as CoolingSpec;
    if (coolingSpec.tdpSupport < cpuSpec.tdp) {
      issues.push({
        message: `${cooling.name} (${coolingSpec.tdpSupport}W) may struggle cooling ${cpu.name} (${cpuSpec.tdp}W TDP)`,
        severity: 'warning',
        affectedCategories: ['cpu', 'cooling'],
      });
    }
  }

  return issues;
}

export function isComponentCompatible(
  component: PCComponent,
  build: BuildState,
): boolean {
  const testBuild: BuildState = {
    ...build,
    [component.category]: component,
  };
  const issues = getCompatibilityIssues(testBuild);
  return !issues.some(
    (i) =>
      i.severity === 'error' && i.affectedCategories.includes(component.category),
  );
}

export function getIncompatibleCategories(build: BuildState): Set<ComponentCategory> {
  const issues = getCompatibilityIssues(build);
  const cats = new Set<ComponentCategory>();
  issues.forEach((i) => {
    if (i.severity === 'error') {
      i.affectedCategories.forEach((c) => cats.add(c));
    }
  });
  return cats;
}
