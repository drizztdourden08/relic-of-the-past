/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';

interface GameOverlayProps {
  width: number;
  height: number;
  /** The whole frame of the game, for what stands at a place of the world. */
  frameSize: { width: number; height: number };
  profileId?: string;
}

type MenuPhase = 'gameplay' | 'opening' | 'open' | 'closing';

interface MenuSlide {
  menuVisible: boolean;
  transition: string;
}

interface HudRenderable {
  gameMode: string;
  enhancedHudMode: boolean;
  spriteHudRenderable: boolean;
  enhancedRenderable: boolean;
  showMainSlot: boolean;
  showPauseMenu: boolean;
}

interface PauseLayerProps {
  enhancedRenderable: boolean;
  slide: MenuSlide;
}

interface MainHudLayerProps {
  spriteHudRenderable: boolean;
  enhancedRenderable: boolean;
  slide: MenuSlide;
}

interface PictureLayersProps {
  width: number;
  height: number;
  profileId: string | null;
  mainHud: (hud: HudRenderable, slide: MenuSlide) => ReactNode;
  children?: ReactNode;
}

export type { GameOverlayProps, HudRenderable, MainHudLayerProps, MenuPhase, MenuSlide, PauseLayerProps, PictureLayersProps };
