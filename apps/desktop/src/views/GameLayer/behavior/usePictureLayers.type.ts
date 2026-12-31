/* @layer renderer-components @kind types */
import type React from 'react';

type PictureLayerRefs = Readonly<Record<'groundCanvasRef' | 'waterCanvasRef' | 'shadowCanvasRef' | 'weatherCanvasRef', React.RefObject<HTMLCanvasElement | null>>>;

export type { PictureLayerRefs };
