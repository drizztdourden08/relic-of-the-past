/* @layer renderer-components @kind types */
import type { RefObject } from 'react';
import type { DisplaySize } from '../GameLayer.type';

interface GameLayerOverlaysProps {
  status: string;
  gameCanvasRef: RefObject<HTMLCanvasElement | null>;
  width: number;
  height: number;
  frameSize: DisplaySize;
  profileId?: string;
}

export type { GameLayerOverlaysProps };
