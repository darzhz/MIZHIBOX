export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const finePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export const scrollToTopOf = (element) => {
  if (!element) return;
  element.scrollTo({ top: 0, behavior: 'auto' });
};
