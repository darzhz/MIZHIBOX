import { processSteps } from '../data/content';
import { RevealLines } from './RevealLines';

export function Process() {
  return (
    <section id="process" className="process section--dark" aria-labelledby="process-title">
      <div className="container">
        <div className="section-intro">
          <p className="section-label mono" data-reveal>
            <span className="mark" aria-hidden="true" />
            04 — Process
          </p>

          <div className="section-intro__main">
            <RevealLines
              id="process-title"
              className="section-intro__heading process__heading"
              lines={[
                'Three steps.',
                <>
                  Zero friction<span className="accent">.</span>
                </>,
              ]}
            />
            <p className="section-intro__copy" data-reveal style={{ '--reveal-delay': '120ms' }}>
              No studio booking. No shipping manifests. No waiting for an edit bay. Just one
              director, one vision and a clear path from object to screen.
            </p>
          </div>
        </div>

        <ol className="process__steps">
          {processSteps.map((step, index) => (
            <li
              className="process-step"
              key={step.index}
              data-reveal
              style={{ '--reveal-delay': `${index * 110}ms` }}
            >
              <div className="process-step__head">
                <span className="process-step__num mono">{step.index}</span>
                <span className="process-step__slash mono" aria-hidden="true">
                  /
                </span>
                <h3 className="process-step__title">{step.title}</h3>
              </div>

              <p className="process-step__copy">{step.copy}</p>

              <dl className="process-step__meta">
                {step.meta.map((item) => (
                  <div key={item.label}>
                    <dt className="mono">{item.label}</dt>
                    <dd className="mono">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
