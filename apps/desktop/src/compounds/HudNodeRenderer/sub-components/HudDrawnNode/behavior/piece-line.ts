/* @layer renderer-hud @kind logic */
import type { HudLinkSpec, Rect } from '@rotp/hud';
import type { LinePoint } from '../HudDrawnNode.type';
import { linkPoints } from './link-points';
import { CLEAR_OF_HERO } from './link-points.constants';
import type { HeroPoint } from './piece-spot.type';
import { roundHero } from './round-hero';

const pieceLine = (from: Rect, spot: HeroPoint, bend: HudLinkSpec['bend']): LinePoint[] => (
  roundHero(from, spot) ?? linkPoints(from, { x: spot.x, y: spot.y, w: 0, h: 0 }, bend, spot.left - CLEAR_OF_HERO)
);

export { pieceLine };
