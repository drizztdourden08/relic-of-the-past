/* @layer renderer-other @kind logic */
import { createHookDispatcher, openRulesBox } from '@rotp/mod-rules';
import type { ActiveRules, CountedEngine, RuleMove } from '@rotp/mod-rules';
import type { StateStampMods } from '@rotp/game-core';
import { runningMods } from '../run/running-mods';
import { RULES_SEED } from './rules.constants';
import type { RunningRules, WantedRules } from './rules.type';
import { stopRules } from './stop-rules';

interface RulesInput {
  engine: CountedEngine;
  wanted: readonly WantedRules[];
  kept: StateStampMods | null;
  game: () => Uint8Array;
  onMoves: (moves: readonly RuleMove[]) => void;
}

const openRules = ({ engine, wanted, kept, game, onMoves }: RulesInput): RunningRules => {
  const order = wanted.flatMap(({ id, code, allowed, settings }): ActiveRules[] => {
    try {
      return [{ modId: id, allowed, box: openRulesBox({ module: engine.module, code, seed: RULES_SEED, settings, note: kept?.memory[id] }) }];
    } catch (error) {
      stopRules({ modId: id, why: 'fault', text: error instanceof Error ? error.message : String(error) });
      return [];
    }
  });
  const dispatcher = createHookDispatcher({
    order,
    game,
    kept: kept ?? undefined,
    onMoves,
    onStop: (fault) => { queueMicrotask(() => { stopRules(fault); }); },
    onTold: (modId, { name, value }) => { queueMicrotask(() => { runningMods.get(modId)?.box?.tell({ kind: 'rules', name, value }); }); },
  });
  return { wanted, order, dispatcher };
};

export { openRules };
