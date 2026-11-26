import { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Full-screen confetti burst. Pieces are generated once per mount.
 * `fade` = [duration, delay] of the overall fade-out.
 */
export default function Confetti({
  colors,
  count = 100,
  streamers = 6,
  fade = [3, 1.5],
  fall = [3.5, 3],
  maxDelay = 0.8,
}) {
  const pieces = useMemo(() => {
    const height = typeof window !== 'undefined' ? window.innerHeight : 1000;
    return Array.from({ length: count }, (_, i) => {
      const streamer = i < streamers;
      return {
        id: i,
        left: `${100 * Math.random()}%`,
        top: `${-5 - 10 * Math.random()}%`,
        width: streamer ? 3 : 6 + 6 * Math.random(),
        height: streamer ? 20 + 30 * Math.random() : 6 + 6 * Math.random(),
        radius: streamer ? 2 : '50%',
        color: colors[Math.floor(Math.random() * colors.length)],
        dy: 1.2 * height,
        dx: 200 * (Math.random() - 0.5),
        rotate: 360 * (Math.random() > 0.5 ? 1 : -1) * (streamer ? 2 : 3),
        duration: fall[0] + fall[1] * Math.random(),
        delay: maxDelay * Math.random(),
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-[80]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: fade[0], delay: fade[1] }}
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: p.left,
            top: p.top,
            width: p.width,
            height: p.height,
            borderRadius: p.radius,
            background: p.color,
          }}
          animate={{ y: [0, p.dy], x: [p.dx], rotate: [0, p.rotate], opacity: [1, 0.8, 0] }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
        />
      ))}
    </motion.div>
  );
}
