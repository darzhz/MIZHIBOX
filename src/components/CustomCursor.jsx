import { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, [data-cursor]';

export function CustomCursor() {
  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!root || !dot || !ring || !label) return undefined;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let rafId = 0;
    let enabled = false;
    let visible = false;
    const pointer = { x: -100, y: -100 };
    const follower = { x: -100, y: -100 };
    const dotPos = { x: -100, y: -100 };

    const render = () => {
      follower.x += (pointer.x - follower.x) * 0.14;
      follower.y += (pointer.y - follower.y) * 0.14;
      dotPos.x += (pointer.x - dotPos.x) * 0.55;
      dotPos.y += (pointer.y - dotPos.y) * 0.55;

      ring.style.transform = `translate3d(${follower.x.toFixed(2)}px, ${follower.y.toFixed(2)}px, 0)`;
      dot.style.transform = `translate3d(${dotPos.x.toFixed(2)}px, ${dotPos.y.toFixed(2)}px, 0)`;

      rafId = requestAnimationFrame(render);
    };

    const show = () => {
      if (!visible) {
        visible = true;
        root.classList.add('is-visible');
      }
    };

    const onMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!root.classList.contains('is-initialized')) {
        follower.x = pointer.x;
        follower.y = pointer.y;
        dotPos.x = pointer.x;
        dotPos.y = pointer.y;
        root.classList.add('is-initialized');
      }
      show();
    };

    const clearTarget = () => {
      root.classList.remove('is-hover', 'has-label');
      label.textContent = '';
    };

    const onOver = (event) => {
      const target = event.target instanceof Element ? event.target.closest(INTERACTIVE) : null;
      if (!target) {
        clearTarget();
        return;
      }
      root.classList.add('is-hover');
      const text = target.getAttribute('data-cursor-label');
      if (text) {
        label.textContent = text;
        root.classList.add('has-label');
      } else {
        label.textContent = '';
        root.classList.remove('has-label');
      }
    };

    const onOut = (event) => {
      const next = event.relatedTarget instanceof Element ? event.relatedTarget.closest(INTERACTIVE) : null;
      if (!next) clearTarget();
    };

    const onDown = () => root.classList.add('is-down');
    const onUp = () => root.classList.remove('is-down');

    const onLeave = () => {
      visible = false;
      root.classList.remove('is-visible', 'is-down');
      clearTarget();
    };

    const onEnter = () => {
      root.classList.remove('is-initialized');
    };

    const enable = () => {
      if (enabled) return;
      enabled = true;
      document.documentElement.classList.add('has-cursor');
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerover', onOver);
      document.addEventListener('pointerout', onOut);
      window.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('blur', onLeave);
      document.documentElement.addEventListener('mouseleave', onLeave);
      document.documentElement.addEventListener('mouseenter', onEnter);
      rafId = requestAnimationFrame(render);
    };

    const disable = () => {
      if (!enabled) return;
      enabled = false;
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('blur', onLeave);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(rafId);
      onLeave();
      root.classList.remove('is-initialized');
    };

    const sync = () => {
      if (finePointer.matches && !reducedMotion.matches) enable();
      else disable();
    };

    sync();
    finePointer.addEventListener('change', sync);
    reducedMotion.addEventListener('change', sync);

    return () => {
      finePointer.removeEventListener('change', sync);
      reducedMotion.removeEventListener('change', sync);
      disable();
    };
  }, []);

  return (
    <div ref={rootRef} className="cursor" aria-hidden="true">
      <div ref={ringRef} className="cursor__ring">
        <span ref={labelRef} className="cursor__label" />
      </div>
      <div ref={dotRef} className="cursor__dot" />
    </div>
  );
}
