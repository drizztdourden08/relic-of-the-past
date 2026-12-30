/* @layer renderer-components @kind types */
import type { RefObject } from 'react';
import type { ShownPicture } from '@app/stores/picture-swipe-store';

interface PictureSwipeProps {
  gameCanvasRef: RefObject<HTMLCanvasElement | null>;
  width: number;
  height: number;
}

interface SwipeRun {
  to: ShownPicture;
  share: number;
  frames: number;
}

interface SwipeRibbonFrame {
  edge: number;
  isRight: boolean;
  view: { width: number; height: number };
  seconds: number;
}

interface SwipeRibbon {
  draw: (frame: SwipeRibbonFrame) => void;
  clear: () => void;
  dispose: () => void;
}

interface OriginalPainter {
  paint: (canvas: HTMLCanvasElement, game: HTMLCanvasElement) => boolean;
  rest: () => void;
}

export type { OriginalPainter, PictureSwipeProps, SwipeRibbon, SwipeRibbonFrame, SwipeRun };
