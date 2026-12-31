/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../../bridge/wasm-call';
import { LIGHT_SCENE_FLAGS } from './core-frame.constants';
import { lightWants } from './light-wants';

const wanted = new Map<string, number>();

const armLightScene = (user: string, state: keyof typeof LIGHT_SCENE_FLAGS): void => {
  if (state === 'off') wanted.delete(user);
  else wanted.set(user, LIGHT_SCENE_FLAGS[state]);
  const flags = [...wanted.values()].reduce((sum, own) => sum | own, 0);
  lightWants.flags = flags;
  callWhenRunning<void>(undefined, (mod) => { mod.ccall('WasmLightSceneArm', null, ['number'], [flags]); });
};

export { armLightScene };
