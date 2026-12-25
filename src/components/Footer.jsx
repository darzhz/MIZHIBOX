import { useEffect, useState } from 'react';
import { asset } from '../utils';
import { RevealLines } from './RevealLines';

const EMPTY_FORM = { name: '', brand: '', email: '', timeline: '' };

function formatClock() {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).format(new Date());
}

function LocalClock() {
  const [time, setTime] = useState(formatClock);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatClock()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <time>{time}</time>;
}

export function Footer() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [brief, setBrief] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = {
      name: form.name.trim(),
      brand: form.brand.trim(),
      email: form.email.trim(),
      timeline: form.timeline.trim(),
    };
    if (!data.name || !data.brand || !data.email) return;
    setBrief(data);
  };

  const mailtoHref = brief
    ? `mailto:hello@mizhibox.com?subject=${encodeURIComponent(
        `Production inquiry — ${brief.brand}`,
      )}&body=${encodeURIComponent(
        [
          `Name: ${brief.name}`,
          `Brand / Product: ${brief.brand}`,
          `Email: ${brief.email}`,
          `Launch timeline: ${brief.timeline || 'To be confirmed'}`,
          '',
          'Tell us about the launch:',
        ].join('\n'),
      )}`
    : '#';

  return (
    <footer id="inquire" className="footer section--light" aria-labelledby="inquire-title">
      <div className="container">
        <div className="footer__head">
          <p className="section-label mono" data-reveal>
            <span className="mark" aria-hidden="true" />
            05 — Inquire
          </p>

          <div className="footer__headline">
            <RevealLines
              id="inquire-title"
              className="footer__title"
              lines={[
                'Put your',
                'product in',
                <>
                  a new light<span className="accent">.</span>
                </>,
              ]}
            />
            <p className="footer__intro" data-reveal style={{ '--reveal-delay': '140ms' }}>
              Tell us what you&rsquo;re launching. We&rsquo;ll show you what&rsquo;s possible.
            </p>
          </div>
        </div>

        <div className="footer__body">
          <div className="footer__contact" data-reveal>
            <div className="footer__seal-wrap">
              <img
                className="footer__seal"
                src={asset('logo.jpg')}
                alt="Mizhibox Video Production Co. seal"
                width="104"
                height="104"
                loading="lazy"
                decoding="async"
              />
              <p className="mono footer__seal-caption">
                [ Video Production Co.
                <br />
                Est. 2026 ]
              </p>
            </div>

            <p className="footer__contact-copy">
              Have a launch on the calendar? Tell us what you&rsquo;re making. We&rsquo;ll take it
              from there.
            </p>

            <div className="footer__links">
              <a
                href="https://www.instagram.com/mizhibox/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram <span aria-hidden="true">↗</span>
              </a>
              <a href="mailto:hello@mizhibox.com">
                hello@mizhibox.com <span aria-hidden="true">↗</span>
              </a>
            </div>

            <p className="footer__avail mono">
              <span className="live-dot" aria-hidden="true" />
              Now booking — Q1 2027
            </p>
          </div>

          <div className="footer__form-wrap" data-reveal style={{ '--reveal-delay': '100ms' }}>
            {brief ? (
              <div className="inquiry-success" role="status">
                <p className="mono inquiry-success__kicker">
                  [ Brief ready — {brief.brand} ]
                </p>
                <h3 className="inquiry-success__title">One last step. Send it to the studio.</h3>
                <p className="inquiry-success__copy">
                  Your brief is ready to send. Open it in your mail app and we&rsquo;ll take it from
                  there. Prefer to write your own? Reach us at{' '}
                  <a href="mailto:hello@mizhibox.com">hello@mizhibox.com</a>.
                </p>
                <div className="inquiry-success__actions">
                  <a className="btn" href={mailtoHref}>
                    Send via email
                    <span className="btn__arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                  <button
                    type="button"
                    className="text-link mono"
                    onClick={() => setBrief(null)}
                  >
                    ← Edit brief
                  </button>
                </div>
              </div>
            ) : (
              <form className="inquiry-form" onSubmit={handleSubmit}>
                <div className="field">
                  <label className="mono" htmlFor="inquiry-name">
                    Name
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="field">
                  <label className="mono" htmlFor="inquiry-brand">
                    Brand / Product
                  </label>
                  <input
                    id="inquiry-brand"
                    name="brand"
                    type="text"
                    autoComplete="organization"
                    placeholder="What are we launching?"
                    value={form.brand}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="field">
                  <label className="mono" htmlFor="inquiry-email">
                    Email
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@brand.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="field">
                  <label className="mono" htmlFor="inquiry-timeline">
                    Launch Timeline
                  </label>
                  <input
                    id="inquiry-timeline"
                    name="timeline"
                    type="text"
                    placeholder="e.g. Q1 2027 — six weeks"
                    value={form.timeline}
                    onChange={handleChange}
                  />
                </div>

                <div className="inquiry-form__actions">
                  <button type="submit" className="btn">
                    Start a Production
                    <span className="btn__arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                  <p className="inquiry-form__note mono">
                    [ No deck required — a link and a deadline is enough ]
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true" data-reveal>
          MIZHIBOX<span className="footer__reg">®</span>
        </div>

        <div className="footer__bottom mono">
          <p>© 2026 Mizhibox Video Production Co.</p>
          <p className="footer__clock">
            [ Worldwide — local time <LocalClock /> ]
          </p>
          <div className="footer__bottom-links">
            <a href="https://www.instagram.com/mizhibox/" target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
