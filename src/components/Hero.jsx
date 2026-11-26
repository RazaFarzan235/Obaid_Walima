import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import { theme } from '../data/theme';
import { media } from '../data/invitation';

/** Seconds after "Tap to open" before the names fade in (the envelope animation runs ~6s). */
const TEXT_REVEAL_DELAY_MS = 6000;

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

  const open = async () => {
    const video = videoRef.current;
    if (!video || opened) return;
    try {
      video.muted = true; // the invitation music is a separate <audio>, so the video itself stays silent
      video.playsInline = true;
      await video.play();
      onOpen();
    } catch {
      // Autoplay refused; the guest can simply tap again.
    }
  };

  const textStyle = { color: 'var(--opening-text)', textShadow: 'var(--opening-shadow)' };

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: theme.heroBg }}
    >
      <video
        ref={videoRef}
        src={media.heroVideo}
        poster={media.heroPoster}
        className="absolute inset-0 h-full w-full cursor-pointer object-cover"
        playsInline
        muted
        preload="auto"
        controls={false}
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback nofullscreen"
        tabIndex={0}
        aria-label="Tap to open the invitation"
        onContextMenu={(e) => e.preventDefault()}
        onClick={open}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && open()}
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
