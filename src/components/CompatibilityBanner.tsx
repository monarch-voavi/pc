import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, XCircle } from 'lucide-react';
import { BuildState, CompatibilityIssue } from '../types';
import { getCompatibilityIssues } from '../utils/compatibility';

interface Props {
  build: BuildState;
}

export default function CompatibilityBanner({ build }: Props) {
  const issues = getCompatibilityIssues(build);

  return (
    <AnimatePresence>
      {issues.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden"
        >
          <div className="px-6 py-3 space-y-2">
            {issues.map((issue: CompatibilityIssue, i: number) => (
              <motion.div
                key={i}
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className={`flex items-start gap-2 px-3 py-2 rounded-lg text-sm ${
                  issue.severity === 'error'
                    ? 'bg-red-500/10 border border-red-500/20 text-red-400'
                    : 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400'
                }`}
              >
                {issue.severity === 'error' ? (
                  <XCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                )}
                <span>{issue.message}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
