/* @layer renderer-app @kind logic */
import { createHookDispatcher, openRulesBox } from '@rotp/mod-rules';
import type { RulesSource } from '@rotp/mod-rules';
import { runningMods } from '../run/running-mods';
import { RULES_SEED } from './rules.constants';
import type { RulesInput, RunningRules } from './rules.type';
import { savedMemory } from './saved-memory';
import { settingsOf } from './settings-of';
import { stopRules } from './stop-rules';
import { tellOfLostWishes } from './tell-of-lost-wishes';

const openRules = ({ engine, wanted, kept, game, onMoves }: RulesInput): RunningRules => {
  const sources = wanted.map(({ id, code, allowed, numbers }): RulesSource => ({
    modId: id,
    allowed,
    open: (note) => openRulesBox({ module: engine.module, code, seed: RULES_SEED, settings: settingsOf(id), ...numbers, note }),
  }));
  const dispatcher = createHookDispatcher({
    sources,
    kept,
    game,
    onMoves,
    onLost: (modId, count) => { queueMicrotask(() => { tellOfLostWishes(modId, count); }); },
    memoryOfFile: savedMemory.of,
    onSaved: savedMemory.keep,
    onStop: (fault) => { queueMicrotask(() => { stopRules(fault); }); },
    onTold: (modId, { name, value }) => { queueMicrotask(() => { runningMods.get(modId)?.box?.tell({ kind: 'rules', name, value }); }); },
  });
  return { wanted, dispatcher };
};

export { openRules };
