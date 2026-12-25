import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { asset } from '../utils';

const REEL_POSTER = asset('media/hero-poster.webp');
const REEL_SOURCE = asset('media/hero-reel.mp4');

export function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const reduced = useReducedMotion();
  const [userPaused, setUserPaused] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (reduced) setUserPaused(true);
  }, [reduced]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.04 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const shouldPlay = inView && !userPaused;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    if (!shouldPlay) {
      video.pause();
      return undefined;
    }

    const play = () => {
      video.play().catch(() => {});
    };

    if (video.readyState >= 2) {
      play();
      return undefined;
    }

    video.addEventListener('loadeddata', play, { once: true });
    return () => video.removeEventListener('loadeddata', play);
  }, [shouldPlay]);

  const toggleReel = () => setUserPaused((paused) => !paused);

  return (
    <section ref={sectionRef} id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__top">
          <p className="hero__meta mono">
            <span className="live-dot" aria-hidden="true" />
            [ Showreel — 2026 ]
          </p>
          <div className="hero__top-right">
            <span className="hero__meta hero__meta--spec mono">[ 20 SEC LOOP / 9:16 / 24 FPS ]</span>
            <button
              type="button"
              className="hero__pause mono"
              onClick={toggleReel}
              aria-label={shouldPlay ? 'Pause showreel' : 'Play showreel'}
            >
              <span aria-hidden="true">{shouldPlay ? '❚❚' : '▶'}</span>
              {shouldPlay ? 'Pause reel' : 'Play reel'}
            </button>
          </div>
        </div>

        <div className="hero__content">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">
              <span style={{ '--i': 0 }}>Products,</span>
            </span>
            <span className="hero__line">
              <span style={{ '--i': 1 }}>
                Filmed <span className="hero__line-break">beyond</span>
              </span>
            </span>
            <span className="hero__line">
              <span style={{ '--i': 2 }}>
                Physics<span className="accent">.</span>
              </span>
            </span>
          </h1>
        </div>

        <div className="hero__bg" aria-hidden="true">
          <div className="hero__visual">
            <video
              ref={videoRef}
              className="hero__video"
              poster={REEL_POSTER}
              muted
              loop
              playsInline
              preload="metadata"
              tabIndex={-1}
            >
              <source src={REEL_SOURCE} type="video/mp4" />
            </video>
          </div>
          <div className="hero__scrim hero__scrim--top" />
          <div className="hero__scrim hero__scrim--bottom" />
        </div>

        <div className="hero__strip">
          <span className="mono">[ Est. 2026 ]</span>
          <span className="mono hero__strip-mid">[ Product film &amp; visual direction ]</span>
          <a href="#approach" className="mono hero__scroll">
            [ Scroll ↓ ]
          </a>
        </div>
      </div>
    </section>
  );
}
