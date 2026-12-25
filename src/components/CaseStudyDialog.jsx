import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { asset } from '../utils';

const RATIOS = [
  { label: '16:9', value: '16:9', className: '16x9' },
  { label: '4:5', value: '4:5', className: '4x5' },
  { label: '9:16', value: '9:16', className: '9x16' },
];

function CaseStudyContent({ dialogRef, project, nextProject, total, onNext }) {
  const [ratio, setRatio] = useState('16:9');
  const reduced = useReducedMotion();
  const totalLabel = String(total).padStart(2, '0');
  const activeRatio = RATIOS.find((item) => item.value === ratio) ?? RATIOS[0];

  const handleNext = () => {
    onNext();
    window.requestAnimationFrame(() => {
      dialogRef.current?.scrollTo({
        top: 0,
        behavior: reduced ? 'auto' : 'smooth',
      });
    });
  };

  return (
    <>
      <p className="sr-only" aria-live="polite">
        Now showing {project.client}: {project.filmTitle}
      </p>

      <div className="case-dialog__bar">
        <p className="mono case-dialog__count">
          <span className="case-dialog__count-full">Case study — </span>
          {project.index} / {totalLabel}
        </p>

        <div className="case-dialog__ratios" role="group" aria-label="Player aspect ratio">
          {RATIOS.map((item) => (
            <button
              key={item.value}
              type="button"
              className="case-dialog__ratio mono"
              onClick={() => setRatio(item.value)}
              aria-pressed={ratio === item.value}
            >
              {item.label}
            </button>
          ))}
        </div>

        <form method="dialog" className="case-dialog__close-form">
          <button type="submit" className="case-dialog__close mono">
            <span className="case-dialog__close-full">Close</span>
            <span aria-hidden="true">✕</span>
          </button>
        </form>
      </div>

      <div className="case-dialog__stage">
        <div className={`case-dialog__frame case-dialog__frame--${activeRatio.className}`}>
          <video
            key={project.id}
            className="case-dialog__video"
            controls
            muted
            playsInline
            preload="metadata"
            poster={asset(project.poster)}
            autoPlay={!reduced}
            width="1600"
            height="900"
            aria-label={`${project.client} case film: ${project.filmTitle}`}
          >
            <source src={asset(project.video)} type="video/mp4" />
          </video>
        </div>
      </div>

      <div className="case-dialog__content">
        <div className="case-dialog__intro">
          <p className="mono case-dialog__kicker">
            [ {project.format} — {project.year} ]
          </p>
          <h2 id="case-dialog-title" className="case-dialog__title">
            {project.client}
          </h2>
          <p className="case-dialog__film">{project.filmTitle}</p>
          <p className="case-dialog__summary">{project.summary}</p>
        </div>

        <div className="case-dialog__grid">
          <div className="case-dialog__notes">
            <p className="mono case-dialog__label">[ Creative direction ]</p>
            {project.direction.map((paragraph) => (
              <p className="case-dialog__note" key={paragraph.slice(0, 24)}>
                {paragraph}
              </p>
            ))}
            <div className="case-dialog__tags">
              {project.tags.map((tag) => (
                <span className="mono" key={tag}>
                  [{tag}]
                </span>
              ))}
            </div>
          </div>

          <aside className="case-dialog__specs" aria-label="Project details">
            <dl>
              <div>
                <dt className="mono">Client</dt>
                <dd>{project.client}</dd>
              </div>
              <div>
                <dt className="mono">Format</dt>
                <dd>{project.format}</dd>
              </div>
              <div>
                <dt className="mono">Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt className="mono">Runtime</dt>
                <dd>{project.runtime}</dd>
              </div>
              <div>
                <dt className="mono">Deliverables</dt>
                <dd>
                  <ul className="case-dialog__deliverables">
                    {project.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="case-dialog__foot">
          <p className="mono case-dialog__foot-note">
            [ End of case study — {project.index} / {totalLabel} ]
          </p>
          <button type="button" className="case-dialog__next" onClick={handleNext}>
            <span className="mono">Next project</span>
            <span className="case-dialog__next-title">
              {nextProject.index} — {nextProject.client}{' '}
              <span className="accent" aria-hidden="true">
                →
              </span>
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

export function CaseStudyDialog({ dialogRef, project, nextProject, total, onNext, onClosed }) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if ('closedBy' in HTMLDialogElement.prototype) return undefined;

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [dialogRef]);

  return (
    <dialog
      ref={dialogRef}
      id="case-study"
      data-lenis-prevent
      className="case-dialog"
      aria-labelledby="case-dialog-title"
      closedby="any"
      onClose={onClosed}
    >
      {project && nextProject ? (
        <CaseStudyContent
          key={project.id}
          dialogRef={dialogRef}
          project={project}
          nextProject={nextProject}
          total={total}
          onNext={onNext}
        />
      ) : null}
    </dialog>
  );
}
