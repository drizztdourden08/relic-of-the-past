/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { Facing } from '@rotp/game-data';
import type { HudHeroSpec } from '@rotp/hud';
import type { HudHeroFrame } from '../../../behavior/hud-menu-drawing.type';
import type { StyleScope } from '../../../behavior/hud-node-style.type';
import { FACINGS, TURN_ORDER } from '../HudDrawnNode.constants';

const heroFacing = ({ facing, turn = 0 }: HudHeroSpec, frame: HudHeroFrame, scope: StyleScope): Facing => {
  const first = facing ? FACINGS[facing] : frame.facing ?? FACINGS.down;
  const turns = Math.round(resolveValue(turn, scope));
  const at = (TURN_ORDER.indexOf(first) + turns) % TURN_ORDER.length;
  return TURN_ORDER.at(at) ?? first;
};

export { heroFacing };
