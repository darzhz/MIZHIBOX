import { useState } from 'react';
import { capabilities } from '../data/content';
import { asset, finePointer } from '../utils';
import { RevealLines } from './RevealLines';

const TOTAL = String(capabilities.length).padStart(2, '0');

export function Capabilities() {
  const [activeId, setActiveId] = useState(capabilities[0].id);
  const [expandedId, setExpandedId] = useState(capabilities[0].id);

  const active = capabilities.find((item) => item.id === activeId) ?? capabilities[0];

  const handleClick = (id) => {
    setActiveId(id);
    setExpandedId((current) => (current === id ? null : id));
  };

  const handleHover = (id) => {
    if (finePointer()) setActiveId(id);
  };

  return (
    <section id="capabilities" className="capabilities section--light" aria-labelledby="capabilities-title">
      <div className="container">
        <div className="section-intro">
          <p className="section-label mono" data-reveal>
            <span className="mark" aria-hidden="true" />
            03 — Capabilities
          </p>

          <div className="section-intro__main section-intro__main--stacked">
            <RevealLines
              id="capabilities-title"
              className="section-intro__heading capabilities__heading"
              lines={[
                'One studio.',
                'Every frame',
                <>
                  your launch needs<span className="accent">.</span>
                </>,
              ]}
            />
            <p className="section-intro__copy" data-reveal style={{ '--reveal-delay': '120ms' }}>
              From the hero film to the cutdowns that carry it, every deliverable is crafted from
              one coherent visual world.
            </p>
          </div>
        </div>

        <div className="capabilities__layout">
          <div className="capabilities__list">
            {capabilities.map((item) => {
              const expanded = expandedId === item.id;
              const isActive = activeId === item.id;
              return (
                <div
                  className="cap-row"
                  key={item.id}
                  data-active={isActive ? 'true' : 'false'}
                  onPointerEnter={() => handleHover(item.id)}
                >
                  <button
                    type="button"
                    id={`cap-trigger-${item.id}`}
                    className="cap-row__trigger"
                    aria-expanded={expanded}
                    aria-controls={`cap-panel-${item.id}`}
                    onClick={() => handleClick(item.id)}
                    onFocus={() => setActiveId(item.id)}
                  >
                    <span className="cap-row__index mono">{item.id}</span>
                    <span className="cap-row__title-wrap">
                      <span className="cap-row__title">{item.title}</span>
                      <span className="cap-row__summary">{item.summary}</span>
                    </span>
                    <span className="cap-row__plus" aria-hidden="true" />
                  </button>

                  <div
                    id={`cap-panel-${item.id}`}
                    className={`cap-row__panel${expanded ? ' is-open' : ''}`}
                    role="region"
                    aria-labelledby={`cap-trigger-${item.id}`}
                    inert={expanded ? undefined : true}
                  >
                    <div className="cap-row__panel-inner">
                      <div className="cap-row__detail">
                        <p>{item.detail}</p>
                        <ul className="cap-row__deliverables" aria-label={`${item.title} deliverables`}>
                          {item.deliverables.map((deliverable) => (
                            <li className="mono" key={deliverable}>
                              {deliverable}
                            </li>
                          ))}
                        </ul>
                        <div className="cap-row__mobile-preview">
                          <img
                            src={asset(item.preview)}
                            alt={item.previewAlt}
                            width="1000"
                            height="1250"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="capabilities__preview" aria-label="Capability preview">
            <figure className="cap-preview">
              <div className="cap-preview__frame">
                {capabilities.map((item) => {
                  const isActive = item.id === activeId;
                  return (
                    <div
                      className={`cap-preview__slide${isActive ? ' is-active' : ''}`}
                      key={item.id}
                      aria-hidden={isActive ? undefined : true}
                    >
                      <img
                        src={asset(item.preview)}
                        alt={item.previewAlt}
                        width="1000"
                        height="1250"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  );
                })}
                <span className="cap-preview__index mono">
                  [ {active.id} / {TOTAL} ]
                </span>
              </div>
              <figcaption className="cap-preview__caption mono">
                <span>
                  [ Preview {active.id} / {TOTAL} ]
                </span>
                <span>{active.previewLabel}</span>
              </figcaption>
            </figure>
          </aside>
        </div>
      </div>
    </section>
  );
}
