/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import { NO_KEY } from './sprite-packs.constants';

const keys = new WeakMap<EmscriptenModule, string>();

const pushedKey = {
  of: (module: EmscriptenModule): string => keys.get(module) ?? NO_KEY,
  set: (module: EmscriptenModule, key: string): void => { keys.set(module, key); },
};

export { pushedKey };
