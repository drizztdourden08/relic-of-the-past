/* @layer renderer-hud @kind logic */
import { POSE_ORIGIN } from '../../../../PauseHeroPortrait';
import type { HeroPoint, PieceOnHero } from './piece-spot.type';

const heroPoint = ({ picture, piece, placed, zoom }: PieceOnHero): HeroPoint | null => {
  const spot = picture.spots[piece];
  if (!spot) return null;
  const pixel = zoom * placed.scale;
  const from = placed.rect.x + (POSE_ORIGIN.x - picture.at) * pixel;
  const above = placed.rect.y + (POSE_ORIGIN.y - picture.at) * pixel;
  return {
    x: from + (spot.x + 0.5) * pixel,
    y: above + (spot.y + 0.5) * pixel,
    left: from + picture.left * pixel,
    right: from + picture.right * pixel,
    top: above + picture.top * pixel,
  };
};

export { heroPoint };
