/* @layer renderer-other @kind logic */
import { connectModHooks, disconnectModHooks } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { log } from '@app/log-bus';
import type { RunningRules } from './rules.type';

const connectRules = (module: EmscriptenModule, running: RunningRules | null): void => {
  if (running === null || running.dispatcher.wanted() === 0) {
    disconnectModHooks(module);
    return;
  }
  const { dispatcher } = running;
  connectModHooks(module, {
    hooks: dispatcher.wanted(),
    sprites: dispatcher.sprites(),
    answer: (hook, value, about) => {
      try {
        return dispatcher.answer(hook, value, about);
      } catch (error) {
        log.app(`The rules of the mods failed: ${String(error)}`, 'error');
        return value;
      }
    },
  });
};

export { connectRules };
