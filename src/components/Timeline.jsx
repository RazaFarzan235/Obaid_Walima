import { motion } from 'framer-motion';
import { groupProgramByDay } from '../utils/dateTime';

/** Day-grouped program timeline (time on the left, event on the right). */
export default function Timeline({ items }) {
  const groups = groupProgramByDay(items);
  if (groups.length === 0) return null;

  return (
    <div className="max-w-md mx-auto space-y-8">
      {groups.map((group, index) => (
        <motion.div
          key={group.key || 'undated'}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 * index }}
        >
          {group.heading && (
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-primary/30" />
              <p className="font-display text-sm md:text-base font-semibold uppercase tracking-[0.15em] text-primary text-center">
                {group.heading}
              </p>
              <div className="h-px flex-1 bg-primary/30" />
            </div>
          )}
          <div className="space-y-4">
            {group.entries.map(({ time, item }) => (
              <div key={item.name} className="flex gap-4 items-baseline">
                <span className="w-20 shrink-0 text-right text-sm font-semibold text-foreground tabular-nums">
                  {time || '\u2014'}
                </span>
                <div className="flex-1 min-w-0 border-l border-primary/30 pl-4">
                  {item.name && (
                    <p className="text-primary font-display font-semibold text-lg leading-tight break-words">
                      {item.name}
                    </p>
                  )}
                  {item.description && (
                    <p className="text-sm text-muted-foreground mt-1 whitespace-pre-wrap break-words leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
