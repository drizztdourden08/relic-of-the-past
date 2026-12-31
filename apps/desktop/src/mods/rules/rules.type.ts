/* @layer renderer-other @kind logic */
import type { StateStampMods } from '@rotp/game-core';
import type { CountedEngine, HookDispatcher, RuleHook, RuleLines, RuleMove, RuleSettings } from '@rotp/mod-rules';
import type { ModLines, ReadMod } from '@rotp/mods';
import type { ModValues } from '@app/stores/mods-store';

interface WantedRules {
  id: string;
  version: string;
  code: string;
  allowed: readonly RuleHook[];
  settings: RuleSettings;
  lines: ModLines;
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
  lines: readonly RuleLines[];
  kept: StateStampMods | null;
  game: () => Uint8Array;
  onMoves: (moves: readonly RuleMove[]) => void;
}

interface RunningRules {
  wanted: readonly WantedRules[];
  dispatcher: HookDispatcher;
}

export type { RulesFacts, RulesInput, RunningRules, WantedRules };
