/* @layer bridge-wasm @kind constants */
const GESTURE_EVENTS = ['pointerdown', 'touchend', 'keydown', 'click'] as const;
const PENDING_POLL_MS = 50;
const DEFAULT_VOLUME = 100;
const MS_PER_SECOND = 1000;
const LATE_BUFFERS = 2;
const QUIET_IN_S = 0.01;
const ROUGH_PROCESSOR = 'rough-sound';
const STEREO = 2;

export {
  DEFAULT_VOLUME, GESTURE_EVENTS, LATE_BUFFERS, MS_PER_SECOND, PENDING_POLL_MS, QUIET_IN_S, ROUGH_PROCESSOR, STEREO,
};
