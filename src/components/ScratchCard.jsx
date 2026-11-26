import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HeartDivider } from './Ornaments';
import Confetti from './Confetti';
import { formatLongDate, formatTime, formatWeekday } from '../utils/dateTime';

const CLIP_ID = 'scratch-heart-clip';
const HEART_CLIP = 'M0.5,0.96 C0.5,0.96 0.06,0.70 0.06,0.36 C0.06,0.18 0.20,0.06 0.32,0.06 C0.42,0.06 0.48,0.14 0.5,0.24 C0.52,0.14 0.58,0.06 0.68,0.06 C0.80,0.06 0.94,0.18 0.94,0.36 C0.94,0.70 0.5,0.96 0.5,0.96 Z';
const HEART_OUTLINE = 'M50,96 C50,96 6,70 6,36 C6,18 20,6 32,6 C42,6 48,14 50,24 C52,14 58,6 68,6 C80,6 94,18 94,36 C94,70 50,96 50,96 Z';

/** Paints the glittery foil that the guest scratches off. */
function paintFoil(canvas, palette) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.offsetWidth;
  const h = canvas.offsetHeight;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const base = ctx.createRadialGradient(0.4 * w, 0.35 * h, 10, 0.5 * w, 0.5 * h, 0.75 * Math.max(w, h));
  base.addColorStop(0, palette.gradStart);
  base.addColorStop(0.45, palette.gradMid);
  base.addColorStop(1, palette.gradEnd);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  const specks = Math.floor(w * h * 0.22);
  for (let i = 0; i < specks; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = Math.random();
    let color;
    if (r < 0.55) color = `rgba(${palette.speckLightRgb}, ${0.35 + 0.55 * Math.random()})`;
    else if (r < 0.85) color = `rgba(${palette.speckMidRgb}, ${0.4 + 0.5 * Math.random()})`;
    else if (r < 0.95) color = `rgba(${palette.speckDarkRgb}, ${0.4 + 0.4 * Math.random()})`;
    else color = `rgba(255, 255, 255, ${0.55 + 0.4 * Math.random()})`;
    ctx.fillStyle = color;
    const size = Math.random() < 0.92 ? 1 : 1.5;
    ctx.fillRect(x, y, size, size);
  }

  for (let i = 0; i < 80; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = `rgba(${palette.sparkleRgb}, ${0.7 + 0.3 * Math.random()})`;
    ctx.beginPath();
    ctx.arc(x, y, 1.2 + 0.8 * Math.random(), 0, 2 * Math.PI);
    ctx.fill();
  }

  const vignette = ctx.createRadialGradient(w / 2, h / 2, 0.2 * Math.min(w, h), w / 2, h / 2, 0.7 * Math.max(w, h));
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);
}

export default function ScratchCard({ date, time, title, revealText, palette }) {
  const canvasRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [started, setStarted] = useState(false);
  const scratching = useRef(false);
  const lastPoint = useRef(null);

  useEffect(() => {
    if (canvasRef.current) paintFoil(canvasRef.current, palette);
  }, [palette]);

  const getPoint = useCallback((e) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const touch = 'touches' in e ? e.touches[0] : null;
    const clientX = touch ? touch.clientX : e.clientX;
    const clientY = touch ? touch.clientY : e.clientY;
    if (clientX == null) return null;
    return { x: clientX - rect.left, y: clientY - rect.top };
  }, []);

  const scratch = useCallback(
    (e) => {
      if (!scratching.current) return;
      if (!started) setStarted(true);
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const point = getPoint(e);
      if (!ctx || !point) return;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 44;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (lastPoint.current) {
        ctx.beginPath();
        ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
        ctx.lineTo(point.x, point.y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 22, 0, 2 * Math.PI);
        ctx.fill();
      }
      lastPoint.current = point;

      // Auto-reveal once 40% of the foil has been cleared.
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      for (let i = 3; i < data.length; i += 16) if (data[i] < 200) cleared++;
      if (cleared / (data.length / 16) >= 0.4) setRevealed(true);
    },
    [getPoint, started],
  );

  const startScratch = useCallback(
    (e) => {
      e.preventDefault();
      scratching.current = true;
      lastPoint.current = getPoint(e);
    },
    [getPoint],
  );

  const stopScratch = useCallback(() => {
    scratching.current = false;
    lastPoint.current = null;
  }, []);

  const headingClass = 'font-calligraphy text-4xl md:text-5xl mb-3';
  const timeLabel = formatTime(time);

  return (
    <div className="text-center">
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
        <defs>
          <clipPath id={CLIP_ID} clipPathUnits="objectBoundingBox">
            <path d={HEART_CLIP} />
          </clipPath>
        </defs>
      </svg>

      <AnimatePresence mode="wait">
        {revealed ? (
          <motion.div
            key="post-scratch"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h2 className={headingClass} style={{ color: palette.titleColor }}>
              {revealText}
            </h2>
            <HeartDivider />
          </motion.div>
        ) : (
          <motion.div key="pre-scratch" exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5 }}>
            <motion.h2
              className={headingClass}
              style={{ color: palette.titleColor }}
              animate={started ? {} : { scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              {title}
            </motion.h2>
            <HeartDivider />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative mx-auto aspect-[13/12] w-full max-w-[220px] sm:max-w-[260px]">
        {/* Soft drop shadow behind the heart */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            clipPath: `url(#${CLIP_ID})`,
            background: 'transparent',
            filter: `drop-shadow(0 10px 18px rgba(${palette.shadowRgb}, 0.30))`,
          }}
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `url(#${CLIP_ID})`, WebkitClipPath: `url(#${CLIP_ID})` }}
        >
          {/* The revealed content */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            style={{
              backgroundColor: palette.revealBg,
              backgroundImage: [
                `radial-gradient(ellipse at center, ${palette.revealTexA} 0%, ${palette.revealTexB} 70%, ${palette.revealTexC} 100%)`,
                `radial-gradient(circle at 1px 1px, ${palette.revealTexD} 1px, transparent 1.5px)`,
                'repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0 1px, transparent 1px 8px)',
                'repeating-linear-gradient(-45deg, rgba(0,0,0,0.03) 0 1px, transparent 1px 10px)',
              ].join(', '),
              backgroundSize: 'auto, 12px 12px, auto, auto',
            }}
          >
            <motion.p
              className="font-calligraphic text-xl mb-1 italic"
              style={{ color: palette.invitedColor }}
              initial={false}
              animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            >
              You&apos;re Invited!
            </motion.p>
            <p className="font-display text-base font-bold" style={{ color: palette.dateColor }}>
              {formatLongDate(date)}
            </p>
            <p className="font-calligraphic text-sm" style={{ color: palette.dayColor }}>
              {formatWeekday(date)}
            </p>
            {timeLabel && (
              <p className="text-[10px] mt-1" style={{ color: palette.timeMutedColor }}>
                {timeLabel}
              </p>
            )}
          </div>

          {/* The scratch-off foil */}
          {!revealed && (
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full cursor-pointer touch-none"
              onMouseDown={startScratch}
              onMouseUp={stopScratch}
              onMouseLeave={stopScratch}
              onMouseMove={scratch}
              onTouchStart={startScratch}
              onTouchEnd={stopScratch}
              onTouchMove={scratch}
            />
          )}

          {/* Edge shading + highlight */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(0,0,0,0) 78%, rgba(20,8,0,0.55) 92%, rgba(10,4,0,0.85) 100%)',
              mixBlendMode: 'multiply',
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 38% 22%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 32%)',
            }}
          />
        </div>

        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d={HEART_OUTLINE}
            fill="none"
            stroke={palette.outlineColor}
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
            opacity="0.7"
          />
        </svg>

        {revealed && <Confetti colors={palette.confetti} count={100} streamers={6} fade={[3, 1.5]} fall={[3.5, 3]} />}
      </div>
    </div>
  );
}
