/* @layer bridge-wasm @kind constants */
import type { Color } from './weather-renderer.type';

const NIGHT_COLOR: Color = [0.26, 0.33, 0.44];
const DARK_WORLD_NIGHT: Color = [0.35, 0.3, 0.43];
const MIST_COLOR: Color = [0.44, 0.52, 0.5];
const DARK_WORLD_MIST: Color = [0.42, 0.41, 0.38];
const THICKNESS = { dark: 1, light: 0.36, underCrowns: 0.85 } as const;
const CANOPY_SHADE: Color = [0.27, 0.34, 0.28];
const GLOOM_COLOR: Color = [0.6, 0.66, 0.74];
const CLOUD_DEEP = { perCover: 0.055, flat: 0.0585, bend: 0.68, inRain: 0.3 } as const;
const CLOUD_REACH = { usual: 4, perCover: 0.02, darkWorld: 0.03 } as const;
const DAMP = { story: { soil: 0.42, other: 0.14 }, shower: { soil: 0.24, other: 0.13 } } as const;
const LAMP_COLOR: Color = [0.5, 0.31, 0.13];
const LAMP_REACH = 78;
const LINK_MIDDLE = { x: 8, y: 14 } as const;
const LAMP_FLICKER = { least: 0.9, share: 0.1, perMs: 1 / 90 } as const;
const LINK_FLAME = 'link';
const LIT_SHARE = 2;
const EVERYWHERE: readonly number[] = [-1e6, -1e6, 1e6, 1e6];
const WOODS_PX = 1024;

export {
  EVERYWHERE, WOODS_PX,
  CANOPY_SHADE, CLOUD_DEEP, CLOUD_REACH, DAMP, DARK_WORLD_MIST, DARK_WORLD_NIGHT, GLOOM_COLOR, LAMP_COLOR, LAMP_FLICKER, LAMP_REACH, LINK_FLAME, LINK_MIDDLE, LIT_SHARE, MIST_COLOR, NIGHT_COLOR, THICKNESS,
};
