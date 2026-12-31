/* @layer renderer-components @kind types */
import type { RefObject } from 'react';
import type { DisplaySize } from '../GameLayer.type';

interface GameLayerOverlaysProps {
  status: string;
  gameCanvasRef: RefObject<HTMLCanvasElement | null>;
  width: number;
  height: number;
  /** The whole frame of the game, larger than the picture while only a window of it is shown. */
  frameSize: DisplaySize;
  profileId?: string;
}

export type { GameLayerOverlaysProps };
