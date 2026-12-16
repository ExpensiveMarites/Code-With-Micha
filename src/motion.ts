/** True when the visitor asked their device for less motion. */
export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
