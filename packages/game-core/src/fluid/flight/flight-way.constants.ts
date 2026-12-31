/* @layer bridge-wasm @kind constants */
const WAY_POINTS = 257;
const TURN_REACHES: readonly number[] = [40, 32, 26, 20, 16, 12, 9, 6, 4, 2, 1];
const TURN_SOFTNESS = 5;
const TIGHT_ROOM_PX = 48;
const LEAST_ROOM_PX = 5;
const LOOK_STEP_PX = 14;
const BOW = { share: 0.1, most: 190 } as const;
const WORLD_MIDDLE = 2048;

export { BOW, LEAST_ROOM_PX, LOOK_STEP_PX, TIGHT_ROOM_PX, TURN_REACHES, TURN_SOFTNESS, WAY_POINTS, WORLD_MIDDLE };
