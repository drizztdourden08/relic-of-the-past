/* @layer renderer-components @kind types */
import type { RefObject } from 'react';

interface GameLayerOverlaysProps {
  status: string;
  gameCanvasRef: RefObject<HTMLCanvasElement | null>;
  width: number;
  height: number;
  profileId?: string;
}

export type { GameLayerOverlaysProps };
