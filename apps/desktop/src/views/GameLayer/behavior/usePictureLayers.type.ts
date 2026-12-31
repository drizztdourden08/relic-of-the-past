/* @layer renderer-components @kind types */
import type React from 'react';

type PictureLayerRefs = Readonly<Record<'waterCanvasRef' | 'shadowCanvasRef' | 'weatherCanvasRef', React.RefObject<HTMLCanvasElement | null>>>;

export type { PictureLayerRefs };
