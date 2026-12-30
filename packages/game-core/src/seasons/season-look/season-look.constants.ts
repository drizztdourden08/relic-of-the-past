/* @layer bridge-wasm @kind constants */
import type { SeasonLook, SeasonLooks } from './season-look.type';

const PLAIN_LOOK: SeasonLook = { gain: [1, 1, 1], shade: [1, 1, 1], saturation: 1 };

const LIGHT_LOOKS: SeasonLooks = {
  autumn: { gain: [1.03, 0.995, 0.93], shade: [1.05, 1, 0.92], saturation: 1 },
  winter: { gain: [0.985, 1, 1.03], shade: [0.94, 0.985, 1.08], saturation: 0.94 },
  spring: { gain: [1.015, 1.01, 0.99], shade: [1, 1, 1.01], saturation: 1.02 },
};

const DARK_LOOKS: SeasonLooks = {
  autumn: { gain: [1.02, 0.975, 0.97], shade: [1.03, 0.97, 1], saturation: 1.02 },
  winter: PLAIN_LOOK,
  spring: { gain: [0.99, 0.995, 1.03], shade: [1, 0.98, 1.05], saturation: 1.06 },
};

export { DARK_LOOKS, LIGHT_LOOKS, PLAIN_LOOK };
