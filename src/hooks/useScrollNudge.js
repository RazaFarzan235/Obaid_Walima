import { useEffect } from 'react';

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const INTERACTION_EVENTS = ['wheel', 'touchstart', 'touchmove', 'pointerdown', 'mousedown', 'keydown'];

/**
 * After `delay` ms, if the guest hasn't scrolled or interacted, gently nudges the page
 * down ~90px and back up to hint that there is more content below.
 */
export default function useScrollNudge(enabled, delay = 10000) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || window.scrollY > 0) return undefined;

    let cancelled = false;
    let startTimer;
    let backTimer;
    let raf = 0;
    let animating = false;
    let lastY = 0;

    const cleanupListeners = () => {
      window.removeEventListener('scroll', onScroll);
      INTERACTION_EVENTS.forEach((evt) => window.removeEventListener(evt, cancel));
    };

    function cancel() {
      if (cancelled) return;
      cancelled = true;
      window.clearTimeout(startTimer);
      window.clearTimeout(backTimer);
      cancelAnimationFrame(raf);
      cleanupListeners();
    }

    // Ignore scroll events caused by our own animation.
    function onScroll() {
      if (animating && Math.abs(window.scrollY - lastY) < 2) return;
      cancel();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    INTERACTION_EVENTS.forEach((evt) => window.addEventListener(evt, cancel, { passive: true }));

    const animate = (from, to, duration, done) => {
      const start = performance.now();
      animating = true;
      const step = (now) => {
        if (cancelled) return;
        const t = Math.min((now - start) / duration, 1);
        lastY = from + (to - from) * easeInOutCubic(t);
        window.scrollTo(0, lastY);
        if (t < 1) raf = requestAnimationFrame(step);
        else if (done) done();
      };
      raf = requestAnimationFrame(step);
    };

    startTimer = window.setTimeout(() => {
      if (cancelled) return;
      if (window.scrollY > 0) {
        cancel();
        return;
      }
      animate(0, 90, 1500, () => {
        backTimer = window.setTimeout(() => {
          animate(90, 0, 1500, () => {
            animating = false;
            cleanupListeners();
          });
        }, 300);
      });
    }, delay);

    return cancel;
  }, [enabled, delay]);
}
