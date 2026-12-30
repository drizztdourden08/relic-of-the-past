/* @layer renderer-hud @kind constants */
import type { PictureCut } from './file-select.type';

const GROUND_CUTS: Readonly<Record<string, PictureCut>> = {
  'art/game/scales': { x: 0, y: 0, w: 16, h: 16, keepsBlack: true },
  'art/game/title-plate': { x: 16, y: 15, w: 161, h: 32, keepsBlack: false },
  'art/game/frame': { x: 16, y: 55, w: 224, h: 160, keepsBlack: false },
};

export { GROUND_CUTS };
