/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../../bridge/wasm-call';
import { LIGHT_SCENE_FLAGS } from './core-frame.constants';

const armLightScene = (state: keyof typeof LIGHT_SCENE_FLAGS): void =>
  callWhenRunning<void>(undefined, (mod) => { mod.ccall('WasmLightSceneArm', null, ['number'], [LIGHT_SCENE_FLAGS[state]]); });

export { armLightScene };
