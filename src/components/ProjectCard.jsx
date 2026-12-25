import { useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { asset, finePointer } from '../utils';

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path
        d="M3 13 13 3M5 3h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ProjectCard({ project, index, total, onOpen }) {
  const videoRef = useRef(null);
  const linkRef = useRef(null);
  const [videoActive, setVideoActive] = useState(false);
  const reduced = useReducedMotion();
  const totalLabel = String(total).padStart(2, '0');

  const resetMagnet = () => {
    const link = linkRef.current;
    if (!link) return;
    link.style.setProperty('--mx', '0px');
    link.style.setProperty('--my', '0px');
  };

  const handleEnter = () => {
    if (reduced || !finePointer()) return;
    const video = videoRef.current;
    if (!video) return;
    setVideoActive(true);
    video.play().catch(() => setVideoActive(false));
  };

  const handleLeave = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        setVideoActive(false);
      }
    }
    setVideoActive(false);
    resetMagnet();
  };

  const handleMove = (event) => {
    if (reduced || !finePointer()) return;
    const link = linkRef.current;
    if (!link) return;
    const rect = link.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    link.style.setProperty('--mx', `${(x * 9).toFixed(2)}px`);
    link.style.setProperty('--my', `${(y * 7).toFixed(2)}px`);
  };

  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onOpen();
  };

  return (
    <article
      className="project-card"
      data-orientation={project.orientation}
      data-reveal
      style={{ '--reveal-delay': `${index * 50}ms` }}
    >
      <a
        ref={linkRef}
        className="project-card__link"
        href={`#case-${project.id}`}
        onClick={handleClick}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}
        onPointerMove={handleMove}
        onBlur={handleLeave}
        aria-haspopup="dialog"
        aria-label={`Open case study: ${project.client}, ${project.filmTitle}`}
        data-cursor-label="View"
      >
        <div className="project-card__media">
          <div className="project-card__parallax">
            <div className="project-card__visual">
              <img
                className="project-card__poster"
                src={asset(project.poster)}
                alt=""
                width={project.orientation === 'tall' ? 1200 : 1600}
                height={project.orientation === 'tall' ? 1500 : 900}
                loading="lazy"
                decoding="async"
              />
              <video
                ref={videoRef}
                className={`project-card__video${videoActive ? ' is-playing' : ''}`}
                muted
                loop
                playsInline
                preload="none"
                poster={asset(project.poster)}
                width="720"
                height="1280"
                tabIndex={-1}
                aria-hidden="true"
              >
                <source src={asset(project.video)} type="video/mp4" />
              </video>
            </div>
          </div>

          <div className="project-card__shade" aria-hidden="true" />

          <span className="project-card__index mono">
            {project.index} <span>/ {totalLabel}</span>
          </span>

          <span className="project-card__arrow" aria-hidden="true">
            <ArrowIcon />
          </span>

          <span className="project-card__cta mono" aria-hidden="true">
            View case study
            <span className="project-card__cta-mark">↗</span>
          </span>
        </div>

        <div className="project-card__meta">
          <div className="project-card__titles">
            <h3 className="project-card__client">{project.client}</h3>
            <p className="project-card__subtitle mono">{project.cardSubtitle}</p>
          </div>
          <div className="project-card__specs mono">
            <span className="project-card__format">{project.format}</span>
            <span>{project.year}</span>
          </div>
        </div>
      </a>
    </article>
  );
}
