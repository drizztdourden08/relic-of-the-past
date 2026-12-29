/* @layer renderer-hud @kind types */
import type { RefObject } from 'react';

interface HudLayerCanvasProps {
  surface: RefObject<HTMLCanvasElement | null>;
  width: number;
  height: number;
  isHandled?: boolean;
}

export type { HudLayerCanvasProps };
