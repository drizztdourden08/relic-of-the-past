/* @layer packages @kind logic */
import type { RuleHook } from '../box/rules-box.type';
import { checksumOfFile } from './checksum-of-file';
import { createRulesInPlay } from './create-rules-in-play';
import { eventsBetween } from './events-between';
import { HOOK_BITS } from './hook-bits.constants';
import type { HookDispatcher, HookDispatcherInput, RulesMemory } from './hook-dispatcher.type';
import { lookAtGame } from './look-at-game';

const HOOK_OF_BIT = new Map((Object.entries(HOOK_BITS) as [RuleHook, number][]).map(([hook, bit]) => [bit, hook]));

const createHookDispatcher = (input: HookDispatcherInput): HookDispatcher => {
  const { game, kept: first, memoryOfFile, onSaved } = input;
  let frame = 0;
  let seen: RulesMemory['seen'] = null;
  const rules = createRulesInPlay({ ...input, frame: () => frame });
  const restore = (given: RulesMemory | null): void => {
    const kept = given ?? memoryOfFile(checksumOfFile(game()));
    frame = kept?.frame ?? 0;
    seen = given?.seen ?? null;
    rules.open(kept?.memory ?? {});
  };
  const memory = (): RulesMemory => ({ memory: rules.notes(), frame, seen });
  const endFrame = (): void => {
    const now = lookAtGame(game(), seen);
    if (seen !== null) eventsBetween(seen, now, game()).forEach(({ hook, value, about }) => { rules.tell(hook, value, about); });
    seen = now;
    rules.tell('frame', 0, 0);
    frame += 1;
  };
  const watchers: Partial<Record<RuleHook, (about: number) => void>> = {
    frame: endFrame,
    saved: (about) => {
      rules.tell('saved', 0, about);
      onSaved(checksumOfFile(game()), memory());
    },
    opened: (about) => {
      restore(null);
      rules.tell('opened', 0, about);
    },
  };

  restore(first);
  return {
    answer: (bit, value, about) => {
      const hook = HOOK_OF_BIT.get(bit);
      if (hook === undefined) return value;
      if (hook === 'sprite') return rules.takeOver(about);
      const watch = watchers[hook];
      if (watch === undefined) return rules.pass(hook, value, about);
      watch(about);
      return value;
    },
    wanted: rules.wanted,
    sprites: rules.sprites,
    memory,
    restore,
    change: rules.change,
  };
};

export { createHookDispatcher };
