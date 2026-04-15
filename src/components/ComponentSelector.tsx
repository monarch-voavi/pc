import { AnimatePresence, motion } from 'framer-motion';
import { allComponents } from '../data/components';
import { useConfigStore, STEPS } from '../store/useConfigStore';
import { isComponentCompatible } from '../utils/compatibility';
import ComponentCard from './ComponentCard';

export default function ComponentSelector() {
  const { activeStep, build, selectComponent, removeComponent } = useConfigStore();

  const stepInfo = STEPS.find((s) => s.id === activeStep)!;
  const components = allComponents[activeStep] ?? [];
  const selected = build[activeStep];

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-6 py-4">
        <div className="mb-5">
          <h2 className="text-xl font-bold text-gray-100">
            {stepInfo.label}
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {components.length} options available
            {selected && (
              <span className="ml-2 text-purple-400">· {selected.name} selected</span>
            )}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-3"
          >
            {components.map((comp) => {
              const isSelected = selected?.id === comp.id;
              const isIncompatible = !isSelected && !isComponentCompatible(comp, build);

              return (
                <ComponentCard
                  key={comp.id}
                  component={comp}
                  isSelected={isSelected}
                  isIncompatible={isIncompatible}
                  onSelect={() => selectComponent(comp)}
                  onDeselect={() => removeComponent(comp.category)}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
