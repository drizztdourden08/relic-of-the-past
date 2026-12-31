/* @layer packages @kind logic */
import type { EmscriptenModule } from '../../types';
import { connectModHooks } from './connect-mod-hooks';

const disconnectModHooks = (mod: EmscriptenModule): void => {
  if (mod.onModHook === undefined) return;
  connectModHooks(mod, { hooks: 0, sprites: [], answer: (_hook, value) => value });
  delete mod.onModHook;
};

export { disconnectModHooks };
