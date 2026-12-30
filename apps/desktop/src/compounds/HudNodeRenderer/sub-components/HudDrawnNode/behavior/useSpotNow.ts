/* @layer renderer-hud @kind hook */
import { resolveValue } from '@rotp/hud';
import type { HudLinkSpec } from '@rotp/hud';
import type { DrawnSurface } from '../HudDrawnNode.type';
import { equippedPicture } from './equipped-picture';
import { heroPartOf } from './hero-part-of';
import { heroPoint } from './hero-point';
import { NO_POSES } from './piece-spot.constants';
import type { HeroPoint } from './piece-spot.type';
import { useHeroMoment } from './useHeroMoment';

const useSpotNow = ({ hero, piece }: HudLinkSpec, surface: DrawnSurface): HeroPoint | null => {
  const { nodes, menu, dataScope } = surface;
  const part = heroPartOf(nodes, hero);
  const moment = useHeroMoment(part?.spec.poses ?? NO_POSES, surface);
  if (!part || !piece) return null;
  const picture = equippedPicture(menu?.hero, moment);
  return picture && heroPoint({ ...part, picture, piece, zoom: resolveValue(part.spec.zoom, dataScope) });
};

export { useSpotNow };
