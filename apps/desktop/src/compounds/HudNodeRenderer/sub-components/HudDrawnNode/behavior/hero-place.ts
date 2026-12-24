/* @layer renderer-hud @kind logic */
import type { HudHeroSpec, PlacedNode } from '@rotp/hud';
import { POSE_ORIGIN } from '../../../../PauseHeroPortrait';
import type { HudHeroFrame, HudHeroSpot } from '../../../hud-menu-drawing.type';

interface HeroPlace { x: number; y: number; unit: number }

interface HeroStance { frame: HudHeroFrame; spot?: HudHeroSpot | null }

const heroPlace = (
  place: HudHeroSpec['place'], zoom: number, { rect, scale }: PlacedNode, { frame, spot }: HeroStance,
): HeroPlace | null => {
  const { offsetX = 0, offsetY = 0 } = frame;
  if (place === 'here') return { x: offsetX * zoom * scale, y: offsetY * zoom * scale, unit: scale };
  if (!spot) return null;
  const pixel = spot.unit * zoom;
  return {
    x: spot.x - rect.x + (offsetX - POSE_ORIGIN.x) * pixel,
    y: spot.y - rect.y + (offsetY - POSE_ORIGIN.y) * pixel,
    unit: spot.unit,
  };
};

export { heroPlace };
