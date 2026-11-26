import { useCallback, useEffect, useRef, useState } from 'react';
import { Clock, Heart } from 'lucide-react';
import { invitation, media } from './data/invitation';
import { theme } from './data/theme';
import Hero from './components/Hero';
import FamilyIntro from './components/FamilyIntro';
import Blessing from './components/Blessing';
import ClosingSection from './components/ClosingSection';
import MusicButton from './components/MusicButton';
import Section from './components/Section';
import ScratchCard from './components/ScratchCard';
import Countdown from './components/Countdown';
import Timeline from './components/Timeline';
import VenueSection from './components/VenueSection';
import { HeartDivider } from './components/Ornaments';
import useScrollNudge from './hooks/useScrollNudge';

// Side padding applied to every top-level <section> so content sits inside the paper artwork.
const CONTENT_INSET =
  '[&>section]:px-12 min-[400px]:[&>section]:px-[4.5rem] sm:[&>section]:px-20 md:[&>section]:px-24';

const PAGE_PATTERN =
  "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a96e' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")";

function preloadImages(urls) {
  return Promise.all(
    urls.map(
      (url) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = resolve;
          img.onerror = resolve;
          img.src = url;
        }),
    ),
  );
}

export default function App() {
  const audioRef = useRef(null);
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(true);
  const [artworkReady, setArtworkReady] = useState(false);

  // Wait for the paper artwork so it doesn't pop in while scrolling.
  useEffect(() => {
    let active = true;
    preloadImages([media.welcomeBg, media.generalBg, media.endBg]).then(() => active && setArtworkReady(true));
    return () => {
      active = false;
    };
  }, []);

  // Keep the page locked on the envelope until the guest taps "Tap to open".
  useEffect(() => {
    if (opened) return undefined;
    const { body, documentElement: html } = document;
    const previous = {
      bodyOverflow: body.style.overflow,
      bodyTouch: body.style.touchAction,
      bodyOverscroll: body.style.overscrollBehavior,
      htmlOverflow: html.style.overflow,
    };
    body.style.overflow = 'hidden';
    body.style.touchAction = 'none';
    body.style.overscrollBehavior = 'none';
    html.style.overflow = 'hidden';
    const blockTouchMove = (e) => e.cancelable && e.preventDefault();
    document.addEventListener('touchmove', blockTouchMove, { passive: false });
    return () => {
      body.style.overflow = previous.bodyOverflow;
      body.style.touchAction = previous.bodyTouch;
      body.style.overscrollBehavior = previous.bodyOverscroll;
      html.style.overflow = previous.htmlOverflow;
      document.removeEventListener('touchmove', blockTouchMove);
    };
  }, [opened]);

  // Play/pause the music with the mute button and when the tab is hidden.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (muted || !opened) audio.pause();
    else audio.play().catch(() => {});
  }, [muted, opened]);

  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) audio.pause();
      else if (!muted && opened) audio.play().catch(() => {});
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onVisibility);
    };
  }, [muted, opened]);

  const handleOpen = useCallback(() => {
    setMuted(false);
    setOpened(true);
    // Called inside the tap gesture so browsers allow audio playback.
    audioRef.current?.play().catch(() => {});
  }, []);

  useScrollNudge(opened, 10000);

  const { welcome } = theme;
  const closingNames = `${invitation.groomName} & ${invitation.brideName}`;

  const pageBackground = artworkReady
    ? {
        backgroundImage: `url(${media.welcomeBg}), url(${media.generalBg})`,
        backgroundPosition: 'top center, center 128.7523vw',
        backgroundRepeat: 'no-repeat, repeat-y',
        backgroundSize: '100% auto, 100% auto',
      }
    : undefined;

  return (
    <div
      data-invitation-page
      className="min-h-screen"
      style={{
        ...theme.cssVars,
        backgroundColor: `hsl(${theme.cssVars['--background']})`,
        color: `hsl(${theme.cssVars['--foreground']})`,
      }}
    >
      <audio ref={audioRef} loop preload="auto" src={media.music} />

      {/* Faint decorative pattern over the whole page */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{ backgroundImage: PAGE_PATTERN }}
        aria-hidden
      />

      <MusicButton muted={muted} onToggle={() => setMuted((m) => !m)} />

      <Hero data={invitation} opened={opened} onOpen={handleOpen} />

      <div className="bg-background text-foreground" style={pageBackground}>
        <FamilyIntro data={invitation.family} />

        {/* Welcome message */}
        <section className="relative px-10 py-24 md:px-14 md:py-32 overflow-hidden">
          <div className="max-w-2xl mx-auto text-center relative">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div
                className="h-px w-20"
                style={{ background: `linear-gradient(to right, transparent, ${welcome.accent})` }}
              />
              <Heart size={14} style={{ color: welcome.accent }} fill="currentColor" />
              <div
                className="h-px w-20"
                style={{ background: `linear-gradient(to left, transparent, ${welcome.accent})` }}
              />
            </div>
            <p
              className="font-calligraphic text-2xl md:text-3xl leading-relaxed italic whitespace-pre-wrap break-words"
              style={{ color: welcome.textColor, textShadow: welcome.textShadow }}
            >
              {invitation.welcomeMessage}
            </p>
            <div className="flex items-center justify-center gap-3 mt-8">
              <div
                className="h-px w-20"
                style={{ background: `linear-gradient(to right, transparent, ${welcome.accent})` }}
              />
              <Heart size={14} style={{ color: welcome.accent }} fill="currentColor" />
              <div
                className="h-px w-20"
                style={{ background: `linear-gradient(to left, transparent, ${welcome.accent})` }}
              />
            </div>
          </div>
        </section>

        <div className={CONTENT_INSET} style={{ '--artwork-field': theme.cssVars['--card'] }}>
          <Section>
            <ScratchCard
              date={invitation.weddingDate}
              time={invitation.weddingTime}
              title={invitation.scratchTitle}
              revealText={invitation.scratchRevealText}
              palette={theme.scratch}
            />
          </Section>

          <Section>
            <Countdown
              date={invitation.weddingDate}
              time={invitation.weddingTime}
              title={invitation.countdownTitle}
            />
          </Section>

          <Blessing data={invitation.blessing} />

          <Section>
            <div className="text-center">
              <Clock className="mx-auto text-primary mb-3" size={28} />
              <h2 className="font-calligraphy text-4xl md:text-5xl text-primary mb-2">{invitation.programTitle}</h2>
              <HeartDivider />
            </div>
            <Timeline items={invitation.dayProgram} />
          </Section>

          <VenueSection venue={invitation.venue} buttonLabel={invitation.viewMapsLabel} />
          <VenueSection venue={invitation.receptionVenue} buttonLabel={invitation.viewMapsLabel} />
        </div>

        <div
          className={CONTENT_INSET}
          style={{
            '--artwork-field': theme.cssVars['--card'],
            backgroundImage: `url(${media.endBg})`,
            backgroundPosition: 'bottom center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '100% auto',
          }}
        >
          <ClosingSection data={invitation.closing} date={invitation.weddingDate} names={closingNames} />
          <div className="pb-20" aria-hidden />
        </div>
      </div>
    </div>
  );
}
