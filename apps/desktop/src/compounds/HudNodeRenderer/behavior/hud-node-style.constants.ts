/* @layer renderer-hud @kind constants */
import type { PlateBox } from './hud-node-style.type';

const OUTLINE_STEPS: readonly (readonly [number, number])[] = [[1, 0], [-1, 0], [0, 1], [0, -1]];

const OUTLINE_MAX_WIDTH = 2;

const BLUR_TO_DEVIATION = 0.5;

const BORDER_SIDES = ['top', 'right', 'bottom', 'left'] as const;

const BORDER_SIDE_CAPS = { top: 'Top', right: 'Right', bottom: 'Bottom', left: 'Left' } as const;

const NO_PLATE: PlateBox = { unit: 1, css: {} };

export { BLUR_TO_DEVIATION, BORDER_SIDE_CAPS, BORDER_SIDES, NO_PLATE, OUTLINE_MAX_WIDTH, OUTLINE_STEPS };
