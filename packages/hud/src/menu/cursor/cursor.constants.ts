/* @layer shared-hud @kind constants */
import type { HudFocusNeighbours } from '../../types/hud-interact';

interface Heading { along: 'x' | 'y'; sign: 1 | -1 }

const HEADINGS: Record<keyof HudFocusNeighbours, Heading> = {
  up: { along: 'y', sign: -1 },
  down: { along: 'y', sign: 1 },
  left: { along: 'x', sign: -1 },
  right: { along: 'x', sign: 1 },
};

const SAME_LINE = 0.5;
const SIDEWAYS_WEIGHT = 2;
const TIE_WEIGHT = 0.001;

export { HEADINGS, SAME_LINE, SIDEWAYS_WEIGHT, TIE_WEIGHT };
export type { Heading };
