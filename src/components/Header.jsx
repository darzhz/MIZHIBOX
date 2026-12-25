import { useEffect, useRef, useState } from 'react';
import { navLinks } from '../data/content';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { getLenis } from '../hooks/useSmoothScroll';

const SECTION_IDS = navLinks.map((link) => link.id);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(SECTION_IDS);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMenuNav = (event, id) => {
    event.preventDefault();
    menuRef.current?.close();
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(target);
      } else {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
      window.history.replaceState(null, '', `#${id}`);
    });
  };

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <a href="#top" className="site-header__brand" aria-label="Mizhibox — back to top">
          MIZHIBOX<sup>®</sup>
        </a>

        <nav className="site-header__nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`site-header__link mono${active === link.id ? ' is-active' : ''}`}
              aria-current={active === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="site-header__menu-btn mono"
          onClick={() => menuRef.current?.showModal()}
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
        >
          Menu
        </button>
      </header>

      <dialog
        ref={menuRef}
        id="mobile-menu"
        data-lenis-prevent
        className="menu-dialog"
        aria-labelledby="mobile-menu-title"
        closedby="any"
      >
        <div className="menu-dialog__top">
          <h2 id="mobile-menu-title" className="mono">
            [ Menu ]
          </h2>
          <form method="dialog">
            <button type="submit" className="menu-dialog__close mono">
              Close <span aria-hidden="true">✕</span>
            </button>
          </form>
        </div>

        <nav className="menu-dialog__nav" aria-label="Mobile">
          {navLinks.map((link, index) => (
            <a key={link.id} href={`#${link.id}`} onClick={(event) => handleMenuNav(event, link.id)}>
              <span className="mono">0{index + 1}</span>
              <span>{link.label}</span>
              <span className="menu-dialog__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </nav>

        <div className="menu-dialog__foot">
          <a
            href="https://www.instagram.com/mizhibox/"
            target="_blank"
            rel="noreferrer"
            className="mono"
          >
            Instagram ↗
          </a>
          <p className="mono">[ Product film &amp; visual direction ]</p>
        </div>
      </dialog>
    </>
  );
}
