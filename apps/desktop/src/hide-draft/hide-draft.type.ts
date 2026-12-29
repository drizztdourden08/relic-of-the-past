/* @layer renderer-app @kind types */
import type { HideRules } from '@rotp/play-modes';

type RuleGroup = 'round' | 'picture' | 'hider' | 'world' | 'points';

interface RuleChoice {
  id: string;
  group: RuleGroup;
  values: readonly string[];
  isTime?: boolean;
  isPlain?: boolean;
  read: (rules: HideRules) => string;
  write: (rules: HideRules, value: string) => HideRules;
}

export type { RuleChoice, RuleGroup };
