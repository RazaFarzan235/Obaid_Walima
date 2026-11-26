import { Heart } from 'lucide-react';

/** Small "line – heart – line" divider used under section titles. */
export function HeartDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-6">
      <div className="w-16 h-px bg-primary/30" />
      <Heart size={10} className="text-primary opacity-50" fill="currentColor" />
      <div className="w-16 h-px bg-primary/30" />
    </div>
  );
}

/** Wavy ornamental line with dots. */
export function WaveDivider({ className = '', style }) {
  return (
    <svg viewBox="0 0 400 40" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0 20 Q50 5 100 20 Q150 35 200 20 Q250 5 300 20 Q350 35 400 20"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.3"
      />
      <path
        d="M0 20 Q50 10 100 20 Q150 30 200 20 Q250 10 300 20 Q350 30 400 20"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.2"
      />
      {[50, 100, 150, 200, 250, 300, 350].map((x) => (
        <circle key={x} cx={x} cy={20 + 8 * Math.sin(0.03 * x)} r="2" fill="currentColor" opacity="0.25" />
      ))}
    </svg>
  );
}

/** Decorative swirl used in the footer corners. */
export function CornerSwirl({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M5 5C5 5 20 10 30 25C40 40 35 55 25 60C15 65 10 55 15 45C20 35 35 30 45 35C55 40 50 55 40 60"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M10 2C10 2 25 8 32 20C39 32 36 42 30 46"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.3"
      />
      <circle cx="30" cy="25" r="2" fill="currentColor" opacity="0.4" />
      <circle cx="25" cy="60" r="1.5" fill="currentColor" opacity="0.3" />
      <circle cx="45" cy="35" r="1.5" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
