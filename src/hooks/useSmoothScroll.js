import { useEffect } from 'react';
import Lenis from 'lenis';

let lenisInstance = null;

export const getLenis = () => lenisInstance;

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      wheelMultiplier: 1,
      anchors: true,
      stopInertiaOnNavigate: true,
      prevent: (node) =>
        node instanceof Element &&
        (node.matches('dialog') ||
          node.closest('dialog') !== null ||
          node.closest('[data-lenis-prevent]') !== null),
    });

    lenisInstance = lenis;

    return () => {
      if (lenisInstance === lenis) lenisInstance = null;
      lenis.destroy();
    };
  }, []);
}
