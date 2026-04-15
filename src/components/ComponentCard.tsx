import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { PCComponent } from '../types';
import { CPUSpec, GPUSpec, RAMSpec, StorageSpec, CoolingSpec, MotherboardSpec, CaseSpec } from '../types';
import clsx from 'clsx';

interface Props {
  component: PCComponent;
  isSelected: boolean;
  isIncompatible: boolean;
  onSelect: () => void;
  onDeselect: () => void;
}

function getSpecLine(c: PCComponent): string {
  switch (c.category) {
    case 'cpu': {
      const s = c.specs as CPUSpec;
      return `${s.cores}C/${s.threads}T · ${s.boostClock}GHz · ${s.socket} · TDP ${s.tdp}W`;
    }
    case 'motherboard': {
      const s = c.specs as MotherboardSpec;
      return `${s.socket} · ${s.formFactor} · ${s.ramType} · ${s.maxRamSlots} slots`;
    }
    case 'gpu': {
      const s = c.specs as GPUSpec;
      return `${s.vram}GB VRAM · TDP ${s.tdp}W · ${s.length}mm`;
    }
    case 'ram': {
      const s = c.specs as RAMSpec;
      return `${s.capacity}GB ${s.type} ${s.speed}MHz · ${s.modules}×${s.capacity / s.modules}GB`;
    }
    case 'storage': {
      const s = c.specs as StorageSpec;
      return `${s.capacity >= 1000 ? s.capacity / 1000 + 'TB' : s.capacity + 'GB'} ${s.type} · ${s.readSpeed >= 1000 ? (s.readSpeed / 1000).toFixed(1) + ' GB/s' : s.readSpeed + ' MB/s'}`;
    }
    case 'case': {
      const s = c.specs as CaseSpec;
      return `${s.formFactors.join('/')} · GPU max ${s.maxGpuLength}mm · Cooler max ${s.maxCoolerHeight}mm`;
    }
    case 'cooling': {
      const s = c.specs as CoolingSpec;
      return s.type === 'aio'
        ? `AIO ${s.radiatorSize}mm · Up to ${s.tdpSupport}W TDP`
        : `Air Cooler ${s.height}mm · Up to ${s.tdpSupport}W TDP`;
    }
  }
}

export default function ComponentCard({ component, isSelected, isIncompatible, onSelect, onDeselect }: Props) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{
        opacity: isIncompatible ? 0.35 : 1,
        y: 0,
        scale: isSelected ? 1.01 : 1,
      }}
      exit={{ opacity: 0, y: -8 }}
      whileHover={!isIncompatible ? { y: -2 } : {}}
      transition={{ duration: 0.2 }}
      onClick={() => {
        if (isIncompatible) return;
        if (isSelected) onDeselect();
        else onSelect();
      }}
      className={clsx(
        'relative rounded-xl border p-4 cursor-pointer transition-colors duration-200 select-none',
        isSelected
          ? 'border-purple-500/70 bg-purple-500/10 shadow-[0_0_20px_rgba(168,85,247,0.15)]'
          : isIncompatible
          ? 'border-[#2a2a3a] bg-[#16161e] cursor-not-allowed'
          : 'border-[#2a2a3a] bg-[#16161e] hover:border-purple-500/40 hover:bg-[#1e1e2a]',
      )}
    >
      {/* Badge */}
      {component.badge && (
        <span className="absolute top-3 right-3 text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-400 border border-purple-500/30 tracking-wider">
          {component.badge}
        </span>
      )}

      {/* Incompatible overlay icon */}
      {isIncompatible && (
        <div className="absolute top-3 right-3">
          <X className="w-4 h-4 text-red-500/70" />
        </div>
      )}

      {/* Selected checkmark */}
      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-3 right-3 w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center"
        >
          <Check className="w-3.5 h-3.5 text-white" />
        </motion.div>
      )}

      <div className="flex items-start gap-4">
        {/* Emoji icon */}
        <div className={clsx(
          'w-12 h-12 rounded-lg flex items-center justify-center text-2xl flex-shrink-0',
          isSelected ? 'bg-purple-500/20' : 'bg-[#0a0a0f]',
        )}>
          {component.image}
        </div>

        <div className="flex-1 min-w-0 pr-6">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-0.5">
            {component.brand}
          </p>
          <h3 className={clsx(
            'font-semibold text-sm leading-tight mb-1.5',
            isSelected ? 'text-purple-300' : isIncompatible ? 'text-gray-600' : 'text-gray-100',
          )}>
            {component.name}
          </h3>
          <p className="text-xs text-gray-500 font-mono leading-relaxed">
            {getSpecLine(component)}
          </p>
        </div>
      </div>

      {/* Price */}
      <div className="mt-3 pt-3 border-t border-[#2a2a3a] flex items-center justify-between">
        <span className={clsx(
          'text-lg font-bold font-mono',
          isSelected ? 'text-green-400' : isIncompatible ? 'text-gray-600' : 'text-gray-200',
        )}>
          ${component.price.toLocaleString()}
        </span>
        {isSelected ? (
          <span className="text-xs text-purple-400 font-medium">Selected</span>
        ) : isIncompatible ? (
          <span className="text-xs text-red-500/70 font-medium">Incompatible</span>
        ) : (
          <span className="text-xs text-gray-500 group-hover:text-purple-400 transition-colors">
            Click to select
          </span>
        )}
      </div>
    </motion.div>
  );
}
