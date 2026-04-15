import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Download, Trash2, CheckCircle2, Circle } from 'lucide-react';
import { STEPS, useConfigStore } from '../store/useConfigStore';
import { getCompatibilityIssues } from '../utils/compatibility';
import clsx from 'clsx';

const categoryIcons: Record<string, string> = {
  cpu: '🔲',
  motherboard: '🟣',
  gpu: '🟢',
  ram: '⚪',
  storage: '💾',
  case: '🖥️',
  cooling: '❄️',
};

export default function BuildSummary() {
  const { build, totalPrice, removeComponent, resetBuild, hasErrors } = useConfigStore();
  const issues = getCompatibilityIssues(build);
  const price = totalPrice();
  const errCount = issues.filter((i) => i.severity === 'error').length;
  const warnCount = issues.filter((i) => i.severity === 'warning').length;
  const selectedCount = Object.values(build).filter(Boolean).length;

  const handleExport = () => {
    const lines: string[] = [
      '=== PC BUILD EXPORT ===',
      `Generated: ${new Date().toLocaleDateString()}`,
      '',
    ];
    STEPS.forEach((step) => {
      const comp = build[step.id];
      if (comp) {
        lines.push(`${step.label.toUpperCase()}`);
        lines.push(`  ${comp.brand} ${comp.name}`);
        lines.push(`  $${comp.price}`);
        lines.push('');
      }
    });
    lines.push(`TOTAL: $${price.toLocaleString()}`);
    if (errCount > 0) {
      lines.push('');
      lines.push('⚠ COMPATIBILITY ISSUES:');
      issues.filter(i => i.severity === 'error').forEach(i => lines.push(`  • ${i.message}`));
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-pc-build.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <aside className="w-72 xl:w-80 flex-shrink-0 flex flex-col border-l border-[#2a2a3a] bg-[#111118]">
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#2a2a3a]">
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-bold text-gray-100 flex items-center gap-2">
            <ShoppingCart className="w-4 h-4 text-purple-400" />
            Build Summary
          </h2>
          <button
            onClick={resetBuild}
            className="text-gray-600 hover:text-red-400 transition-colors p-1 rounded"
            title="Reset build"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-gray-600">
          {selectedCount}/7 components selected
        </p>
      </div>

      {/* Components list */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
        {STEPS.map((step) => {
          const comp = build[step.id];
          return (
            <div key={step.id} className="group">
              <AnimatePresence mode="wait">
                {comp ? (
                  <motion.div
                    key={comp.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#16161e] border border-[#2a2a3a] group/item"
                  >
                    <span className="text-base mt-0.5">{categoryIcons[step.id]}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-gray-600 uppercase tracking-wider font-medium">
                        {step.shortLabel}
                      </p>
                      <p className="text-xs text-gray-300 font-medium leading-tight truncate">
                        {comp.brand} {comp.name}
                      </p>
                      <p className="text-xs text-green-400 font-mono font-bold mt-0.5">
                        ${comp.price.toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => removeComponent(step.id)}
                      className="opacity-0 group-hover/item:opacity-100 transition-opacity text-gray-600 hover:text-red-400 p-0.5 flex-shrink-0"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`empty-${step.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2.5 p-2.5 rounded-lg border border-dashed border-[#2a2a3a]"
                  >
                    <Circle className="w-3.5 h-3.5 text-gray-700 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] text-gray-600 uppercase tracking-wider font-medium">
                        {step.shortLabel}
                      </p>
                      <p className="text-xs text-gray-700">Not selected</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Status badges */}
      {(errCount > 0 || warnCount > 0) && (
        <div className="px-5 py-2 border-t border-[#2a2a3a] flex gap-2 flex-wrap">
          {errCount > 0 && (
            <span className="text-xs px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
              {errCount} error{errCount > 1 ? 's' : ''}
            </span>
          )}
          {warnCount > 0 && (
            <span className="text-xs px-2 py-0.5 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
              {warnCount} warning{warnCount > 1 ? 's' : ''}
            </span>
          )}
        </div>
      )}

      {/* Total + Export */}
      <div className="px-5 py-4 border-t border-[#2a2a3a] space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-gray-500">Total</span>
          <motion.span
            key={price}
            initial={{ scale: 1.15, color: '#4ade80' }}
            animate={{ scale: 1, color: '#f3f4f6' }}
            transition={{ duration: 0.3 }}
            className="text-2xl font-bold font-mono text-gray-100"
          >
            ${price.toLocaleString()}
          </motion.span>
        </div>

        {selectedCount === 7 && !hasErrors() && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 text-xs text-green-400 bg-green-500/10 border border-green-500/20 rounded-lg px-3 py-2"
          >
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            Build is complete & compatible!
          </motion.div>
        )}

        <motion.button
          onClick={handleExport}
          disabled={selectedCount === 0}
          whileHover={selectedCount > 0 ? { scale: 1.02 } : {}}
          whileTap={selectedCount > 0 ? { scale: 0.98 } : {}}
          className={clsx(
            'w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200',
            selectedCount > 0
              ? errCount > 0
                ? 'bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 border border-yellow-500/30'
                : 'bg-purple-500 hover:bg-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]'
              : 'bg-[#1e1e2a] text-gray-700 cursor-not-allowed border border-[#2a2a3a]',
          )}
        >
          <Download className="w-4 h-4" />
          Export Build
          {errCount > 0 && <span className="text-xs opacity-70">(with issues)</span>}
        </motion.button>
      </div>
    </aside>
  );
}
