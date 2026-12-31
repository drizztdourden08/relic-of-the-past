/* @layer renderer-app @kind logic */
import { createHookDispatcher, openRulesBox } from '@rotp/mod-rules';
import type { RulesSource } from '@rotp/mod-rules';
import { roomsOfMod } from '../rooms/rooms-of-mod';
import { runningMods } from '../run/running-mods';
import { RULES_SEED } from './rules.constants';
import type { RulesInput, RunningRules } from './rules.type';
import { savedMemory } from './saved-memory';
import { settingsOf } from './settings-of';
import { stopRules } from './stop-rules';

const openRules = ({ engine, wanted, lines, kept, game, onMoves }: RulesInput): RunningRules => {
  const sources = wanted.map(({ id, code, allowed }, at): RulesSource => ({
    modId: id,
    allowed,
    open: (note) => openRulesBox({ module: engine.module, code, seed: RULES_SEED, settings: settingsOf(id), lines: lines[at], rooms: roomsOfMod(id), note }),
  }));
  const dispatcher = createHookDispatcher({
    sources,
    kept,
    game,
    onMoves,
    memoryOfFile: savedMemory.of,
    onSaved: savedMemory.keep,
    onStop: (fault) => { queueMicrotask(() => { stopRules(fault); }); },
    onTold: (modId, { name, value }) => { queueMicrotask(() => { runningMods.get(modId)?.box?.tell({ kind: 'rules', name, value }); }); },
  });
  return { wanted, dispatcher };
};

export { openRules };
