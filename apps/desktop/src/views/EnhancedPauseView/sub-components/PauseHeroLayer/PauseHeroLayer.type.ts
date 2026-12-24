/* @layer renderer-hud @kind types */
import type { Size } from '@rotp/hud';
import type { ScreenPoint } from '../../EnhancedPauseView.type';

type PauseHeroPlace = 'in-place' | 'centre';

interface PauseHeroLayerProps {
  active: boolean;
  hero: PauseHeroPlace;
  view: Size;
  scale: number;
  counterTransform: string;
  transition: string;
}

interface HeroSpot {
  origin: ScreenPoint;
  zoom: number;
}

export type { HeroSpot, PauseHeroLayerProps, PauseHeroPlace };
