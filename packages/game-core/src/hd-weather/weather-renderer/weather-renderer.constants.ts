/* @layer bridge-wasm @kind constants */
type Color = readonly [red: number, green: number, blue: number];

const NIGHT_COLOR: Color = [0.21, 0.275, 0.39];
const DARK_WORLD_NIGHT: Color = [0.29, 0.25, 0.37];
const LAMP_COLOR: Color = [0.5, 0.31, 0.13];
const LAMP_REACH = 78;
const LINK_MIDDLE = { x: 8, y: 14 } as const;
const LAMP_FLICKER = { least: 0.9, share: 0.1, perMs: 1 / 90 } as const;
const LIT_SHARE = 0.5;
const TIME_ROUND_MS = 3_600_000;

export { DARK_WORLD_NIGHT, LAMP_COLOR, LAMP_FLICKER, LAMP_REACH, LINK_MIDDLE, LIT_SHARE, NIGHT_COLOR, TIME_ROUND_MS };
