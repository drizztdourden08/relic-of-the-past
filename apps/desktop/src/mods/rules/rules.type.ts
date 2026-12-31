/* @layer renderer-other @kind logic */
import type { StateStampMods } from '@rotp/game-core';
import type { CountedEngine, HookDispatcher, RuleHook, RuleMove, RuleSettings } from '@rotp/mod-rules';
import type { ReadMod } from '@rotp/mods';
import type { WorldNumbers } from '../world/mod-world.type';
import type { ModValues } from '@app/stores/mods-store';

interface WantedRules {
  id: string;
  version: string;
  code: string;
  allowed: readonly RuleHook[];
  settings: RuleSettings;
  numbers: WorldNumbers;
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
  onMoves: (moves: readonly RuleMove[]) => number;
}

interface RunningRules {
  wanted: readonly WantedRules[];
  dispatcher: HookDispatcher;
}

export type { RulesFacts, RulesInput, RunningRules, WantedRules };
