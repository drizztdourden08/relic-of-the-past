/* @layer renderer-hud @kind constants */
import type { CSSProperties } from 'react';
import type { HudHeroSpec } from '@rotp/hud';
import type { Facing } from '@rotp/game-data';
import type { Toward } from './HudDrawnNode.type';

const FACINGS: Record<NonNullable<HudHeroSpec['facing']>, Facing> = { up: 0, down: 1, left: 2, right: 3 };

const TURN_ORDER: readonly Facing[] = [FACINGS.down, FACINGS.left, FACINGS.up, FACINGS.right];

const BAR_FLOW: Record<Toward, CSSProperties['flexDirection']> = {
  right: 'row', left: 'row-reverse', up: 'column-reverse', down: 'column',
};

const FILL_EDGE: Record<Toward, CSSProperties> = {
  right: { left: 0, top: 0, bottom: 0 },
  left: { right: 0, top: 0, bottom: 0 },
  up: { bottom: 0, left: 0, right: 0 },
  down: { top: 0, left: 0, right: 0 },
};

const CONTROLLER_LINE = 0.7;

const IDLE_PAD = {};

const PAD_EDGE = 75;

const KEY_EDGE = 35;

const KEY_INK = 55;

export { BAR_FLOW, CONTROLLER_LINE, FACINGS, FILL_EDGE, IDLE_PAD, KEY_EDGE, KEY_INK, PAD_EDGE, TURN_ORDER };
