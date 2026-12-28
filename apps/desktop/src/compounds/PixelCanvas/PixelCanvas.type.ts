/* @layer renderer-components @kind types */
import type { RgbaImage } from '@drizztdourden08/tessera/primitives';

type PixelCanvasPoint = { x: number; y: number };

type PixelCanvasPhase = 'start' | 'move' | 'end';

type PixelCanvasMark = { x: number; y: number; size: number };

type PixelCanvasStroke = (point: PixelCanvasPoint, phase: PixelCanvasPhase) => void;

interface PixelCanvasProps {
  image: RgbaImage;
  label: string;
  zoom: number;
  under?: RgbaImage | null;
  cellSize?: number;
  mark?: PixelCanvasMark | null;
  onStroke?: PixelCanvasStroke;
}

export type { PixelCanvasMark, PixelCanvasPhase, PixelCanvasPoint, PixelCanvasProps, PixelCanvasStroke };
