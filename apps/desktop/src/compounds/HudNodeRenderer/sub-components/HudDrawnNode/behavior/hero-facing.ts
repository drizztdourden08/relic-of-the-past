/* @layer renderer-hud @kind logic */
import type { Facing } from '@rotp/game-data';
import type { HudHeroSpec } from '@rotp/hud';
import type { HudHeroFrame } from '../../../behavior/hud-menu-drawing.type';
import { FACINGS } from '../HudDrawnNode.constants';

const heroFacing = (facing: HudHeroSpec['facing'], frame: HudHeroFrame): Facing => (
  facing ? FACINGS[facing] : frame.facing ?? FACINGS.down
);

export { heroFacing };
