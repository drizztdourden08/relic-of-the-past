/* @layer renderer-hud @kind logic */
import type { Size } from '@rotp/hud';
import type { ScreenPoint } from '../../../EnhancedPauseView.type';
import { CENTRE_ZOOM, HERO_BODY, MENU_RIGHT_EDGE } from '../PauseHeroLayer.constants';
import type { HeroSpot, PauseHeroPlace } from '../PauseHeroLayer.type';

const zoomBeside = (view: Size): number =>
  Math.min(CENTRE_ZOOM, Math.floor((view.w - MENU_RIGHT_EDGE) / HERO_BODY.w));

const centreSpot = (view: Size): HeroSpot | null => {
  const zoom = zoomBeside(view);
  if (zoom < 1) return null;
  const width = HERO_BODY.w * zoom;
  return {
    origin: {
      x: Math.round(Math.max(view.w / 2, MENU_RIGHT_EDGE + width / 2) - width / 2),
      y: Math.round((view.h - HERO_BODY.h * zoom) / 2),
    },
    zoom,
  };
};

const heroSpot = (hero: PauseHeroPlace, anchor: ScreenPoint | null, view: Size): HeroSpot | null => {
  if (hero === 'centre') return centreSpot(view);
  return anchor ? { origin: anchor, zoom: 1 } : null;
};

export { heroSpot };
