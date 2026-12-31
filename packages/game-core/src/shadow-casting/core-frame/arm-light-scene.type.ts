/* @layer bridge-wasm @kind types */
import type { LIGHT_SCENE_FLAGS } from './core-frame.constants';

type LightRecord = keyof typeof LIGHT_SCENE_FLAGS;

export type { LightRecord };
