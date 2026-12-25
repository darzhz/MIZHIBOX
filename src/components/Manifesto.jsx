import { RevealLines } from './RevealLines';

const facts = [
  { value: 'Days', label: 'Not months' },
  { value: '4K', label: 'Master delivery' },
  { value: 'Zero', label: 'Studio limits' },
  { value: 'One', label: 'Master vision' },
];

export function Manifesto() {
  return (
    <section id="approach" className="manifesto section--light" aria-labelledby="approach-title">
      <div className="container manifesto__grid">
        <aside className="manifesto__aside">
          <p className="section-label mono" data-reveal>
            <span className="mark" aria-hidden="true" />
            01 — The approach
          </p>
          <p className="manifesto__note mono" data-reveal style={{ '--reveal-delay': '120ms' }}>
            Objects behave differently when the camera stops obeying gravity.
          </p>
        </aside>

        <div className="manifesto__content">
          <p className="manifesto__eyebrow mono" data-reveal>
            [ The studio ]
          </p>

          <RevealLines
            id="approach-title"
            className="manifesto__statement"
            lines={[
              <>We don&rsquo;t rent</>,
              <>
                soundstages<span className="accent">.</span>
              </>,
              <>We build worlds</>,
              <>around the object.</>,
            ]}
          />

          <div className="manifesto__body">
            <p data-reveal>
              Mizhibox replaces rented soundstages, fragile shipping and rigid shoot days with
              fluid, limitless visual direction. We use computational cinematography to put the
              camera anywhere, move it through matter and build hyper-real environments from the
              first frame.
            </p>
            <p data-reveal style={{ '--reveal-delay': '100ms' }}>
              The result is flagship commercial quality at unprecedented speed — studio-grade
              scale without the logistics, and one coherent visual world carried from hero film
              to cutdown. Your product stays exactly as it is. Everything around it becomes
              possible.
            </p>
          </div>

          <div className="manifesto__facts" data-reveal>
            {facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <span className="fact__value">{fact.value}</span>
                <span className="fact__label mono">{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
