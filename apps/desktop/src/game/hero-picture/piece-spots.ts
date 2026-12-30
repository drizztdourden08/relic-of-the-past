/* @layer renderer-lib @kind logic */
import type { HudHeroPiece } from '@rotp/hud';
import type { HeroPosePicture } from '@rotp/game-core';
import { AIM_HEIGHT, LEAST_PIXELS, PIECE_NUMBERS } from './hero-picture.constants';
import type { HeroPicture, HeroSpot } from './hero-picture.type';

const aimOf = (spots: readonly HeroSpot[], share: number): HeroSpot => {
  const rows = spots.map(({ y }) => y);
  const top = Math.min(...rows);
  return { x: spots.reduce((sum, { x }) => sum + x, 0) / spots.length, y: top + (Math.max(...rows) - top) * share };
};

const spotOf = (spots: readonly HeroSpot[], share: number): HeroSpot | null => {
  if (spots.length < LEAST_PIXELS) return null;
  const aim = aimOf(spots, share);
  const far = ({ x, y }: HeroSpot): number => Math.hypot(x - aim.x, y - aim.y);
  return spots.reduce((best, spot) => (far(spot) < far(best) ? spot : best));
};

const pieceSpots = ({ pieces, side }: Pick<HeroPosePicture, 'pieces' | 'side'>): HeroPicture['spots'] => {
  const all = [...pieces].map((piece, at) => ({ piece, x: at % side, y: Math.floor(at / side) }));
  return Object.fromEntries(Object.entries(PIECE_NUMBERS).flatMap(([name, number]): [HudHeroPiece, HeroSpot][] => {
    const piece = name as HudHeroPiece;
    const spot = spotOf(all.filter((one) => one.piece === number), AIM_HEIGHT[piece]);
    return spot ? [[piece, { x: spot.x, y: spot.y }]] : [];
  }));
};

export { pieceSpots };
