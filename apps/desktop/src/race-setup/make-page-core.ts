/* @layer renderer-lib @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import { FACTORY_NAME } from '@app/game/race-proof/race-proof.constants';
import { isGameModule } from '@app/game/lifecycle/is-game-module';
import { PAGE_GLUE } from './race-setup.constants';

const loadGlue = (): Promise<void> => new Promise((resolve, reject) => {
  const script = document.createElement('script');
  script.src = new URL(PAGE_GLUE, window.location.href).href;
  script.onload = () => { resolve(); };
  script.onerror = () => { reject(new Error('the core did not load')); };
  document.head.appendChild(script);
});

const makePageCore = async (wasmBinary: ArrayBuffer): Promise<EmscriptenModule> => {
  await loadGlue();
  const factory: unknown = Reflect.get(globalThis, FACTORY_NAME);
  if (typeof factory !== 'function') throw new Error('the core did not load');
  const core: unknown = await factory({ noInitialRun: true, wasmBinary, print: () => undefined, printErr: () => undefined });
  if (!isGameModule(core)) throw new Error('the core is not the game');
  return core;
};

export { makePageCore };
