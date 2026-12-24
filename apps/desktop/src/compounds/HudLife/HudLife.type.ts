/* @layer renderer-hud @kind types */
import type { HeartMode } from '../../primitives/HudHeart';

type HeartArt = 'vector' | 'sprite';

interface HudLifeProps {
  healthCurrent: number;
  healthCapacity: number;
  heartMode: HeartMode;
  armor?: number;
  heartArt?: HeartArt;
  showCaption?: boolean;
  caption?: string;
  scale: number;
  spritesBase: string;
}

interface LifeCaptionProps {
  text?: string;
  scale: number;
  spritesBase: string;
}

export type { HudLifeProps, LifeCaptionProps };
