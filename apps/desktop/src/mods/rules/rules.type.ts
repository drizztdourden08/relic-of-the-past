/* @layer renderer-other @kind logic */
import type { StateStampMods } from '@rotp/game-core';
import type { ActiveRules, CountedEngine, HookDispatcher, RuleHook, RuleMove, RuleSettings } from '@rotp/mod-rules';
import type { ReadMod } from '@rotp/mods';
import type { ModValues } from '@app/stores/mods-store';

interface WantedRules {
  id: string;
  code: string;
  allowed: readonly RuleHook[];
  settings: RuleSettings;
}

interface RulesFacts {
  order: readonly string[];
  running: readonly string[];
  found: readonly ReadMod[];
  values: Readonly<Record<string, ModValues>>;
}

interface RulesInput {
  engine: CountedEngine;
  wanted: readonly WantedRules[];
  kept: StateStampMods | null;
  game: () => Uint8Array;
  onMoves: (moves: readonly RuleMove[]) => void;
}

interface RunningRules {
  wanted: readonly WantedRules[];
  order: readonly ActiveRules[];
  dispatcher: HookDispatcher;
}

export type { RulesFacts, RulesInput, RunningRules, WantedRules };
