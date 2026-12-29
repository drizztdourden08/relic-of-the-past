/* @layer renderer-hud @kind constants */
import type { MinimapSettings } from '@rotp/features';

const CORNER_NUMBERS: Readonly<Record<MinimapSettings['minimapCorner'], number>> = {
  'top-left': 1, 'top-right': 2, 'bottom-left': 3, 'bottom-right': 4,
};

const SHAPE_NUMBERS: Readonly<Record<MinimapSettings['minimapShape'], number>> = { hud: 0, round: 1, square: 2 };

const ZOOM_REACH: Readonly<Record<MinimapSettings['minimapZoom'], number>> = { near: 32, middle: 44, far: 64, room: 0 };

const SHOWN = { no: 0, asked: 1, usual: 2 } as const;

const NO_PALACE = 0xff;

export { CORNER_NUMBERS, NO_PALACE, SHAPE_NUMBERS, SHOWN, ZOOM_REACH };
