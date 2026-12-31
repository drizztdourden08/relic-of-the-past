/* @layer bridge-wasm @kind constants */
const BASE_VIEW = { width: 256, height: 224 } as const;
const LARGEST_VIEW = { width: 1024, height: 992 } as const;
const HEIGHT_PX = 56;
const FRAMES_AHEAD = 100;
const FRAME_STEP = 10;
const FEET = { x: 8, y: 12 } as const;

export { BASE_VIEW, FEET, FRAME_STEP, FRAMES_AHEAD, HEIGHT_PX, LARGEST_VIEW };
