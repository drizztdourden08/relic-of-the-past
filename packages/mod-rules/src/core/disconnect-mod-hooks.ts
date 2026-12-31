/* @layer packages @kind logic */
import type { RulesCore } from './rules-core.type';
import { connectModHooks } from './connect-mod-hooks';

const disconnectModHooks = (mod: RulesCore): void => {
  if (mod.onModHook === undefined) return;
  connectModHooks(mod, { hooks: 0, sprites: [], answer: (_hook, value) => value });
  delete mod.onModHook;
};

export { disconnectModHooks };
