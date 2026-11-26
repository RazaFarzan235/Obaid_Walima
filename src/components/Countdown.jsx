import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HeartDivider } from './Ornaments';
import Confetti from './Confetti';
import { toTimestamp } from '../utils/dateTime';

const UNITS = [
  ['days', 'Days'],
  ['hours', 'Hours'],
  ['minutes', 'Minutes'],
  ['seconds', 'Seconds'],
];
const CELEBRATION_COLORS = [
  'hsl(40, 70%, 58%)',
  'hsl(0, 70%, 55%)',
  'hsl(210, 70%, 55%)',
  'hsl(120, 50%, 50%)',
  'hsl(280, 60%, 55%)',
  'hsl(40, 80%, 70%)',
];

const ZERO = { days: 0, hours: 0, minutes: 0, seconds: 0 };

export default function Countdown({ date, time, title }) {
  const [left, setLeft] = useState(ZERO);
  const [done, setDone] = useState(false);
  const target = toTimestamp(date, time);

  useEffect(() => {
    if (!target) return undefined;

    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setLeft(ZERO);
        setDone(true);
        return false;
      }
      setLeft({
        days: Math.floor(diff / 864e5),
        hours: Math.floor((diff % 864e5) / 36e5),
        minutes: Math.floor((diff % 36e5) / 6e4),
        seconds: Math.floor((diff % 6e4) / 1e3),
      });
      return true;
    };

    if (!tick()) return undefined;
    const id = setInterval(() => {
      if (!tick()) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="text-center relative">
      <h2 className="font-calligraphy text-4xl md:text-5xl text-primary mb-3">{title}</h2>
      <HeartDivider />
      <div className="flex justify-center gap-2 sm:gap-4 md:gap-6">
        {UNITS.map(([key, label]) => (
          <div key={key} className="text-center">
            <div className="w-14 sm:w-20 md:w-24 px-1 py-2 sm:px-3 sm:py-3 md:py-4 mb-2 rounded-lg border border-primary/20 bg-primary/10 backdrop-blur-sm">
              <motion.div
                key={left[key]}
                className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-foreground tabular-nums"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {String(left[key]).padStart(2, '0')}
              </motion.div>
            </div>
            <p className="text-[10px] sm:text-xs md:text-sm text-muted-foreground uppercase tracking-wider">
              {label}
            </p>
          </div>
        ))}
      </div>
      {done && (
        <Confetti colors={CELEBRATION_COLORS} count={60} streamers={12} fade={[6, 4]} fall={[3, 2]} />
      )}
    </div>
  );
}
