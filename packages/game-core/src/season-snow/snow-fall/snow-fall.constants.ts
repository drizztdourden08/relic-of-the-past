/* @layer bridge-wasm @kind constants */
import type { Shade } from './snow-fall.type';

const DICE_START = 7;
const FRAME_MS = 1000 / 60;
const MOST_STEPS = 4;
const FULL_FALL = 340;
const FILM_CELLS = 384 * 224;
const MASK_CHANNELS = 2;
const LAYER = { hud: 4, gap: 5, body: 6 } as const;
const SHAPES: readonly (readonly (readonly [x: number, y: number, width: number, height: number])[])[] = [
  [], [[0, 0, 1, 1]], [[0, 0, 2, 2]], [[1, 0, 1, 3], [0, 1, 3, 1]], [[0, 0, 2, 1]], [[0, 0, 2, 1], [1, 1, 2, 1]],
];
const ASH_SHAPES: readonly number[] = [1, 1, 4, 5];
const BORN = { beside: 40, above: 10, below: 200, highest: 190, from: 150, more: 60, small: 0.5, middle: 0.66, turn: 6.3 } as const;
const SNOW_FLAKE = { fall: 0.42, perSize: 0.17, more: 0.15, sway: 0.25, swayMore: 0.5, turns: 0.035, wind: 1.1, slow: 0.6, bySize: 0.2 } as const;
const ASH_FLAKE = { fall: 0.16, more: 0.3, sway: 0.4, swayMore: 0.7, turns: 0.021, wind: 0.8, hot: 0.035, hotByNight: 0.05, liftFrom: 0.35, lift: 0.75, liftSpeed: 0.5, liftPlace: 0.013, liftTone: 6 } as const;
const WIND = { sway: 0.05, speed: 0.6, down: 0.8, share: 0.7 } as const;
const OUT = { beside: 60, highest: 260, below: 30, low: 20 } as const;
const LANDS = { behind: 2, hidden: 6 } as const;
const EMBERS = { most: 60, least: 60, more: 170, longer: 1.6, smokes: 0.45, bright: 1.4, beatSpeed: 9 } as const;
const SMOKE = { night: 0.6, from: 2, to: 15, speed: 0.5, sway: 2.2, bend: 0.42, wide: 0.16, wind: 0.7, share: 0.34, thins: 0.021, fades: 30, color: '206,204,212' } as const;
const GLOW = [[5, 0.05], [3, 0.1], [2, 0.16]] as const;
const SPECK_GLOW = [[5, 0.06], [3, 0.12], [2, 0.2]] as const;
const SHARES = { small: 0.72, large: 0.92, nearGround: 5, powder: 0.9 } as const;
const TONES = { snow: [246, 249, 255] as Shade, snowNight: [22, 16, 0] as Shade, ash: [118, 110, 114] as Shade, ashDim: 0.5, ashLeast: 0.45, ashMore: 0.55 };

const PIXEL_BYTES = 4;

export {
  ASH_FLAKE, ASH_SHAPES, BORN, DICE_START, EMBERS, FILM_CELLS, FRAME_MS, FULL_FALL, GLOW, LANDS, LAYER, MASK_CHANNELS, MOST_STEPS, OUT, PIXEL_BYTES, SHAPES, SHARES,
  SMOKE, SNOW_FLAKE, SPECK_GLOW, TONES, WIND,
};
