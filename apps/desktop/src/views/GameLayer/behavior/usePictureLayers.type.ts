/* @layer renderer-components @kind types */
import type React from 'react';

type PictureLayerRefs = Readonly<Record<'groundCanvasRef' | 'holesCanvasRef' | 'seasonCanvasRef' | 'snowCanvasRef' | 'waterCanvasRef' | 'shadowCanvasRef' | 'snowfallCanvasRef' | 'weatherCanvasRef' | 'coverCanvasRef', React.RefObject<HTMLCanvasElement | null>>>;

export type { PictureLayerRefs };
