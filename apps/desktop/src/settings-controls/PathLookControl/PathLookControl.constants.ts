/* @layer renderer-components @kind constants */
import type { PathLook } from '@rotp/features';
import type { RibbonPoint } from '@rotp/game-core';

const PATH_LOOKS: readonly PathLook[] = ['pixels', 'soft'];

const PREVIEW_SIZE = { width: 128, height: 40 } as const;
const PREVIEW_PIXELS: Readonly<Record<PathLook, number>> = { pixels: 1, soft: 3 };
const PREVIEW_LINE: readonly RibbonPoint[] = [
  { x: -24, y: 28 }, { x: 16, y: 28 }, { x: 40, y: 14 }, { x: 72, y: 14 }, { x: 92, y: 26 }, { x: 112, y: 22 },
];
const PREVIEW_START = -40;
const NO_HUD_AT: RibbonPoint = { x: 0, y: -1000 };
const NO_BLACK = { left: 0, top: 0, right: 0, bottom: 0 } as const;

export { NO_BLACK, NO_HUD_AT, PATH_LOOKS, PREVIEW_LINE, PREVIEW_PIXELS, PREVIEW_SIZE, PREVIEW_START };
