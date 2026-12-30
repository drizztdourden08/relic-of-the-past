/* @layer bridge-wasm @kind constants */
type Color = readonly [red: number, green: number, blue: number];

const NIGHT_COLOR: Color = [0.21, 0.275, 0.39];
const DARK_WORLD_NIGHT: Color = [0.29, 0.25, 0.37];
const LAMP_COLOR: Color = [0.5, 0.31, 0.13];
const LAMP_REACH = 78;
const LIT_SHARE = 0.5;
const TIME_ROUND_MS = 3_600_000;

export { DARK_WORLD_NIGHT, LAMP_COLOR, LAMP_REACH, LIT_SHARE, NIGHT_COLOR, TIME_ROUND_MS };
