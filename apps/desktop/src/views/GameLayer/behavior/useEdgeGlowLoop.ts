/* @layer renderer-components @kind hook */
import { GAME_GLOW_SOURCE } from './game-picture-source.constants';
import { usePictureGlowLoop } from './usePictureGlowLoop';
import type { EdgeGlowLoopParams } from './useEdgeGlowLoop.type';

const useEdgeGlowLoop = (params: EdgeGlowLoopParams): void => usePictureGlowLoop(params, GAME_GLOW_SOURCE);

export { useEdgeGlowLoop };
