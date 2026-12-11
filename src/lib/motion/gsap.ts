/**
 * Shared GSAP setup for scroll scenes (PRD §8.4–8.5).
 * Scenes import from here so ScrollTrigger is registered and configured once.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Mobile address-bar show/hide must not re-layout pinned scenes.
ScrollTrigger.config({ ignoreMobileResize: true });

/** Every scene's motion branch requires this; reduced motion gets the static layout. */
export const MOTION = '(prefers-reduced-motion: no-preference)';

// Pin spacing must be measured after fonts and images settle.
let refreshQueued = false;
function queueRefresh() {
  if (refreshQueued) return;
  refreshQueued = true;
  requestAnimationFrame(() => {
    refreshQueued = false;
    ScrollTrigger.refresh();
  });
}
if (document.readyState !== 'complete') window.addEventListener('load', queueRefresh, { once: true });
document.fonts?.ready.then(queueRefresh);

export { gsap, ScrollTrigger };
