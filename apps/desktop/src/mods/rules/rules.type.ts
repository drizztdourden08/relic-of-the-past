/* @layer renderer-other @kind logic */
import type { ActiveRules, HookDispatcher, RuleHook, RuleSettings } from '@rotp/mod-rules';

interface WantedRules {
  id: string;
  code: string;
  allowed: readonly RuleHook[];
  settings: RuleSettings;
}

interface RunningRules {
  wanted: readonly WantedRules[];
  order: readonly ActiveRules[];
  dispatcher: HookDispatcher;
}

export type { RunningRules, WantedRules };
