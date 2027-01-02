/* @layer packages @kind types */
import type { RuleHook, RuleItems, RuleLines, RulePeople, RuleRooms, RuleSettings } from '../box/rules-box.type';
import type { FileMemory } from './file-memories.type';

interface ReplayedMod {
  id: string;
  code: string;
  allowed: readonly RuleHook[];
  settings: RuleSettings;
  lines: RuleLines;
  rooms: RuleRooms;
  people: RulePeople;
  items: RuleItems;
}

interface ReplayRulesInput {
  module: WebAssembly.Module;
  seed: number;
  list: readonly ReplayedMod[];
  files: readonly FileMemory[];
}

export type { ReplayRulesInput };
