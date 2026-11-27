import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import { theme } from '../data/theme';
import { media } from '../data/invitation';

/** Seconds after "Tap to open" before the names fade in (the envelope animation runs ~6s). */
const TEXT_REVEAL_DELAY_MS = 6000;

const OPENING_SPARKS = [
  { left: '14%', top: '24%', delay: 0.02, size: 8 },
  { left: '24%', top: '40%', delay: 0.16, size: 6 },
  { left: '48%', top: '16%', delay: 0, size: 9 },
  { left: '72%', top: '22%', delay: 0.08, size: 8 },
  { left: '84%', top: '38%', delay: 0.18, size: 6 },
  { left: '34%', top: '58%', delay: 0.22, size: 6 },
  { left: '64%', top: '54%', delay: 0.12, size: 7 },
];

/** Soft gold bloom and a few rising sparks, played once as the envelope opens. */
function OpeningGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0.72 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        style={{
          background:
            'radial-gradient(ellipse at 50% 46%, rgba(255,250,240,0.82) 0%, rgba(201,176,122,0.32) 26%, rgba(255,250,240,0) 62%)',
        }}
      />
      {OPENING_SPARKS.map((spark) => (
        <motion.span
          key={`${spark.left}-${spark.top}`}
          className="absolute block rounded-full"
          style={{
            left: spark.left,
            top: spark.top,
            width: spark.size,
            height: spark.size,
            background: '#f8f3e6',
            boxShadow: '0 0 10px 2px rgba(232, 210, 150, 0.95)',
          }}
          initial={{ opacity: 0, y: 8, scale: 0.3 }}
          animate={{ opacity: [0, 1, 0], y: -42, scale: [0.3, 1, 0.5] }}
          transition={{ duration: 1.55, delay: spark.delay, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

function SubText({ children }) {
  if (!children) return null;
  return (
    <p className="font-display text-sm md:text-base text-primary/85 italic leading-snug whitespace-pre-line mt-1 mb-3 px-4 max-w-md mx-auto text-center drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
      {children}
    </p>
  );
}

/**
 * Full-screen "Tap to open" envelope video. Tapping it plays the video (and the music),
 * unlocks scrolling and, a few seconds later, fades in the couple's names.
 */
export default function Hero({ data, opened, onOpen }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    if (!opened) return undefined;
    const id = window.setTimeout(() => setTextVisible(true), TEXT_REVEAL_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [opened]);

  const open = () => {
    const video = videoRef.current;
    if (!video || opened) return;
    // Open on the first tap. Waiting for video.play() used to swallow that tap when
    // the clip was not ready yet, so the envelope only opened on the second click.
    video.muted = true; // the invitation music is a separate <audio>, so the video itself stays silent
    video.playsInline = true;
    onOpen();

    const play = () => {
      try {
        const pending = video.play();
        if (pending && typeof pending.catch === 'function') {
          pending.catch(() => {
            video.addEventListener(
              'canplay',
              () => {
                video.play().catch(() => {});
              },
              { once: true },
            );
          });
        }
      } catch {
        // The envelope is already open; the poster stays until a frame can play.
      }
    };
    play();
  };

  const textStyle = { color: 'var(--opening-text)', textShadow: 'var(--opening-shadow)' };

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: theme.heroBg }}
    >
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ scale: opened ? 1 : 1.045 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <video
          ref={videoRef}
          src={media.heroVideo}
          poster={media.heroPoster}
          className="absolute inset-0 h-full w-full object-cover"
          playsInline
          muted
          preload="auto"
          controls={false}
          disablePictureInPicture
          controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
          onContextMenu={(e) => e.preventDefault()}
          onPlaying={() => setPlaying(true)}
          onEnded={() => videoRef.current?.pause()}
        />

        {/* Keeps the poster visible until the first frame is actually playing (avoids a black flash on mobile). */}
        {!playing && (
          <img
            src={media.heroPoster}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none"
            style={{ zIndex: 1 }}
          />
        )}
      </motion.div>

      {/* A real button so the first tap opens the envelope, instead of only focusing the video. */}
      {!opened && (
        <button
          type="button"
          className="absolute inset-0 z-20 cursor-pointer border-0 bg-transparent p-0"
          aria-label="Tap to open the invitation"
          onClick={open}
        />
      )}

      <AnimatePresence>{opened && <OpeningGlow />}</AnimatePresence>

      <motion.div
        className="relative -top-16 md:-top-20 z-10 flex w-full flex-col items-center justify-center px-6 text-center pointer-events-none"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: textVisible ? 1 : 0, y: textVisible ? 0 : 30 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="mb-3"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: textVisible ? 1 : 0, scale: textVisible ? 1 : 0.8 }}
          transition={{ delay: 0.2, duration: 1 }}
        >
          <Heart size={26} className="mx-auto" style={{ color: 'var(--opening-text)' }} fill="currentColor" />
        </motion.div>

        <motion.p
          className="mb-3 whitespace-pre-line font-dancing text-2xl md:text-4xl"
          style={textStyle}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: textVisible ? 1 : 0, y: textVisible ? 0 : 14 }}
          transition={{ delay: 0.4, duration: 1 }}
          data-invitation-message
        >
          {data.openingLabel}
        </motion.p>

        <div className="my-3 flex items-center justify-center gap-3">
          <div className="h-px w-16" style={{ backgroundColor: 'var(--opening-divider)' }} />
          <Heart size={10} style={{ color: 'var(--opening-text)' }} fill="currentColor" />
          <div className="h-px w-16" style={{ backgroundColor: 'var(--opening-divider)' }} />
        </div>

        <motion.h1
          data-couple-name="groom"
          className="font-dancing text-6xl leading-none md:text-9xl"
          style={textStyle}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: textVisible ? 1 : 0, y: textVisible ? 0 : 24 }}
          transition={{ delay: 0.6, duration: 1.1 }}
        >
          {data.groomName}
          <SubText>{data.groomSubText}</SubText>
        </motion.h1>

        <motion.p
          data-couple-amp
          className="my-2 font-dancing text-3xl md:text-4xl"
          style={{ color: 'var(--opening-muted)', textShadow: 'var(--opening-shadow)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: textVisible ? 0.85 : 0 }}
          transition={{ delay: 0.85, duration: 1 }}
        >
          &amp;
        </motion.p>

        <motion.h1
          data-couple-name="bride"
          className="font-dancing text-6xl leading-none md:text-9xl"
          style={textStyle}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: textVisible ? 1 : 0, y: textVisible ? 0 : 24 }}
          transition={{ delay: 1.05, duration: 1.1 }}
        >
          {data.brideName}
          <SubText>{data.brideSubText}</SubText>
        </motion.h1>
      </motion.div>

      <AnimatePresence>
        {textVisible && (
          <motion.div
            className="absolute inset-x-0 bottom-20 z-10 flex flex-col items-center gap-2 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 8, 0] }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { delay: 1.4, duration: 0.8 }, y: { duration: 2, repeat: Infinity } }}
          >
            <span className="text-sm uppercase font-bold tracking-widest" style={textStyle}>
              Scroll
            </span>
            <ChevronDown
              size={28}
              strokeWidth={3.25}
              style={{ filter: 'var(--opening-icon-shadow)', color: 'var(--opening-text)' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
