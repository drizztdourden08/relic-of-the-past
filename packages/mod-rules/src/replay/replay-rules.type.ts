/* @layer packages @kind types */
import type { RuleHook, RuleSettings } from '../box/rules-box.type';
import type { FileMemory } from './file-memories.type';

interface ReplayedMod {
  id: string;
  code: string;
  allowed: readonly RuleHook[];
  settings: RuleSettings;
}

interface ReplayRulesInput {
  module: WebAssembly.Module;
  seed: number;
  list: readonly ReplayedMod[];
  files: readonly FileMemory[];
}

export type { ReplayRulesInput };
