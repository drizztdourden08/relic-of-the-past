/* @layer bridge-wasm @kind constants */
const GESTURE_EVENTS = ['pointerdown', 'touchend', 'keydown', 'click'] as const;
const PENDING_POLL_MS = 50;
const DEFAULT_VOLUME = 100;
const MS_PER_SECOND = 1000;

export { GESTURE_EVENTS, MS_PER_SECOND, PENDING_POLL_MS, DEFAULT_VOLUME };
