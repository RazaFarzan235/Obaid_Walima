import { motion } from 'framer-motion';
import { WaveDivider } from './Ornaments';
import { theme } from '../data/theme';

/** Fade-in-on-scroll section with a wavy divider on top. */
export default function Section({ children, className = '' }) {
  return (
    <motion.section
      className={`py-16 md:py-20 px-6 relative overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <WaveDivider
        className="absolute top-0 left-1/2 w-[calc(100%-5rem)] max-w-xl -translate-x-1/2"
        style={{ color: theme.welcome.accent }}
      />
      {children}
    </motion.section>
  );
}
