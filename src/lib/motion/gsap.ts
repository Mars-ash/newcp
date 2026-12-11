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

/**
 * Sets data-live on a scene while it is within one screen of the viewport. Scenes key their
 * will-change rules on it, so only the scenes near the screen hold GPU layers: every layer on
 * the page costs time in every frame (measured: 63 layers with all scenes on Home, most of
 * the late frames on a slow phone). Call it inside the scene's motion branch; it returns the
 * cleanup for that branch.
 */
export function liveWhenNear(root: HTMLElement) {
  const trigger = ScrollTrigger.create({
    trigger: root,
    start: () => `top bottom+=${window.innerHeight}`,
    end: () => `bottom top-=${window.innerHeight}`,
    onToggle: (self) => {
      if (self.isActive) root.dataset.live = '';
      else delete root.dataset.live;
    },
  });
  return () => {
    trigger.kill();
    delete root.dataset.live;
  };
}

export { gsap, ScrollTrigger };
