/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../../bridge/wasm-call';
import type { LightRecord } from './arm-light-scene.type';
import { LIGHT_SCENE_FLAGS } from './core-frame.constants';
import { lightWants } from './light-wants';

const wanted = new Map<string, number>(), whenLit = new Map<string, number>();

const together = (flags: Iterable<number>): number => [...flags].reduce((sum, own) => sum | own, 0);

const armLightScene = (user: string, state: LightRecord, lit: LightRecord = state): void => {
  if (state === 'off') {
    wanted.delete(user);
    whenLit.delete(user);
  } else {
    wanted.set(user, LIGHT_SCENE_FLAGS[state]);
    whenLit.set(user, LIGHT_SCENE_FLAGS[lit]);
  }
  const flags = together(wanted.values());
  Object.assign(lightWants, { flags, whenLit: together(whenLit.values()) });
  callWhenRunning<void>(undefined, (mod) => { mod.ccall('WasmLightSceneArm', null, ['number'], [flags]); });
};

export { armLightScene };
