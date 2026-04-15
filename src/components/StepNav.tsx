import { motion } from 'framer-motion';
import { Check, AlertCircle } from 'lucide-react';
import { STEPS, useConfigStore } from '../store/useConfigStore';
import { getIncompatibleCategories } from '../utils/compatibility';
import clsx from 'clsx';

export default function StepNav() {
  const { activeStep, build, setActiveStep } = useConfigStore();
  const incompatible = getIncompatibleCategories(build);

  return (
    <nav className="flex items-center gap-1 px-6 py-4 overflow-x-auto scrollbar-hide border-b border-[#2a2a3a]">
      {STEPS.map((step, idx) => {
        const isActive = activeStep === step.id;
        const isDone = build[step.id] !== null;
        const isError = incompatible.has(step.id);

        return (
          <button
            key={step.id}
            onClick={() => setActiveStep(step.id)}
            className="flex items-center gap-1 flex-shrink-0 group"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className={clsx(
                'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
                  : isDone && !isError
                  ? 'bg-green-500/10 text-green-400 border border-green-500/30'
                  : isError
                  ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                  : 'text-gray-500 border border-transparent hover:text-gray-300 hover:border-[#2a2a3a]',
              )}
            >
              <span className="flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold">
                {isError ? (
                  <AlertCircle className="w-4 h-4 text-red-400" />
                ) : isDone ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span className={clsx(
                    'w-4 h-4 flex items-center justify-center rounded-full text-xs border',
                    isActive ? 'border-purple-400 text-purple-400' : 'border-gray-600 text-gray-600'
                  )}>
                    {idx + 1}
                  </span>
                )}
              </span>
              <span className="hidden sm:block">{step.label}</span>
              <span className="sm:hidden">{step.shortLabel}</span>
            </motion.div>

            {idx < STEPS.length - 1 && (
              <span className="text-[#2a2a3a] mx-0.5 flex-shrink-0">›</span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
