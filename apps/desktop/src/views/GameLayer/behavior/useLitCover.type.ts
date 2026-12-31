/* @layer renderer-components @kind types */
import type { PictureEffectsParams } from './usePictureEffects.type';

type LitCoverParams = Pick<PictureEffectsParams, 'status' | 'canvasKey' | 'canvasRef' | 'coverCanvasRef' | 'fxCanvasRef' | 'groundCanvasRef' | 'holesCanvasRef' | 'seasonCanvasRef' | 'snowCanvasRef' | 'waterCanvasRef' | 'shadowCanvasRef' | 'snowfallCanvasRef' | 'weatherCanvasRef'> & { isWanted: boolean };

export type { LitCoverParams };
