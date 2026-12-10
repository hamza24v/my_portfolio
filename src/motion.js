import { useSyncExternalStore } from "react";

// One switch for every moving thing on the page, so visitors can pause it
// (WCAG 2.2.2). It starts paused when the system asks for reduced motion.
const listeners = new Set();
let isPaused = false;
let isReady = false;

function init() {
  if (isReady || typeof window === "undefined") return;
  isReady = true;
  isPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isMotionPaused() {
  init();
  return isPaused;
}

export function setMotionPaused(next) {
  isPaused = next;
  document.documentElement.classList.toggle("motion-paused", next);
  listeners.forEach((fn) => fn());
}

export function subscribeMotion(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useMotionPaused() {
  return useSyncExternalStore(subscribeMotion, isMotionPaused, () => false);
}
