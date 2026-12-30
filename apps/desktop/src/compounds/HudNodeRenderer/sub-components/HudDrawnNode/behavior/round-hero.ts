/* @layer renderer-hud @kind logic */
import type { Rect } from '@rotp/hud';
import type { LinePoint } from '../HudDrawnNode.type';
import { CLEAR_OF_HERO } from './link-points.constants';
import type { HeroPoint } from './piece-spot.type';

const roundHero = (from: Rect, spot: HeroPoint): LinePoint[] | null => {
  const start = { x: from.x + from.w, y: from.y + from.h / 2 };
  const isBehindHim = spot.x > (spot.left + spot.right) / 2;
  if (!isBehindHim || start.x >= spot.left || start.y > spot.top - CLEAR_OF_HERO) return null;
  const x = spot.right + CLEAR_OF_HERO;
  return [start, { x, y: start.y }, { x, y: spot.y }, { x: spot.x, y: spot.y }];
};

export { roundHero };
