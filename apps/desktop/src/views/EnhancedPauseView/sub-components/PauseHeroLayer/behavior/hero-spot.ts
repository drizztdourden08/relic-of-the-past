/* @layer renderer-hud @kind logic */
import type { Size } from '@rotp/hud';
import type { ScreenPoint } from '../../../EnhancedPauseView.type';
import { CENTRE_ZOOM, HERO_BODY, MENU_RIGHT_EDGE } from '../PauseHeroLayer.constants';
import type { HeroSpot, PauseHeroPlace } from '../PauseHeroLayer.type';

const centreX = (view: Size): number => {
  const half = (HERO_BODY.w * CENTRE_ZOOM) / 2;
  const middle = view.w / 2;
  const clear = MENU_RIGHT_EDGE + half;
  return clear + half <= view.w ? Math.max(middle, clear) : middle;
};

const centreSpot = (view: Size): HeroSpot => ({
  origin: {
    x: Math.round(centreX(view) - (HERO_BODY.w * CENTRE_ZOOM) / 2),
    y: Math.round((view.h - HERO_BODY.h * CENTRE_ZOOM) / 2),
  },
  zoom: CENTRE_ZOOM,
});

const heroSpot = (hero: PauseHeroPlace, anchor: ScreenPoint | null, view: Size): HeroSpot | null => {
  if (hero === 'centre') return centreSpot(view);
  return anchor ? { origin: anchor, zoom: 1 } : null;
};

export { heroSpot };
