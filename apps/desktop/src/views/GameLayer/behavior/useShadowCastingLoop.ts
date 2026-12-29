/* @layer renderer-components @kind hook */
import { GAME_SHADOW_SOURCE } from './game-picture-source.constants';
import { usePictureShadowLoop } from './usePictureShadowLoop';
import type { ShadowLoopParams } from './useShadowCastingLoop.type';

const useShadowCastingLoop = (params: ShadowLoopParams): void => usePictureShadowLoop(params, GAME_SHADOW_SOURCE);

export { useShadowCastingLoop };
