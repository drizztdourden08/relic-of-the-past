/* @layer renderer-hud @kind constants */
import type { CSSProperties } from 'react';
import type { HudBarSpec, HudHeroSpec } from '@rotp/hud';
import type { Facing } from '@rotp/game-data';

type Toward = NonNullable<HudBarSpec['toward']>;

const FACINGS: Record<NonNullable<HudHeroSpec['facing']>, Facing> = { up: 0, down: 1, left: 2, right: 3 };

const BAR_FLOW: Record<Toward, CSSProperties['flexDirection']> = {
  right: 'row', left: 'row-reverse', up: 'column-reverse', down: 'column',
};

const FILL_EDGE: Record<Toward, CSSProperties> = {
  right: { left: 0, top: 0, bottom: 0 },
  left: { right: 0, top: 0, bottom: 0 },
  up: { bottom: 0, left: 0, right: 0 },
  down: { top: 0, left: 0, right: 0 },
};

export { BAR_FLOW, FACINGS, FILL_EDGE };
