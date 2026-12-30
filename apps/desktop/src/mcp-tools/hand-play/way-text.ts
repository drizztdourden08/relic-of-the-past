/* @layer renderer-app @kind logic */
import type { Point } from '@rotp/game-core';
import { blockerText } from './blocker-text';
import { HITBOX_TOP_PX, TILE_PX } from './hand-play.constants';
import type { LiveScreen, WalkStop } from './hand-play.type';
import { NAMED_WAYS, SHUT_OFF_STOPS } from './way-text.constants';

const wayText = ({ ground: { origin }, obstacles }: LiveScreen, { x, y }: Point, reason: WalkStop): string => {
  if (!SHUT_OFF_STOPS.includes(reason)) return '';
  const goal = { row: Math.floor((y + HITBOX_TOP_PX - origin.y) / TILE_PX), col: Math.floor((x - origin.x) / TILE_PX) };
  const inTheWay = obstacles([goal]) ?? [];
  return inTheWay.length > 0 ? `in the way: ${inTheWay.slice(0, NAMED_WAYS).map(blockerText).join(', then ')}. ` : '';
};

export { wayText };
