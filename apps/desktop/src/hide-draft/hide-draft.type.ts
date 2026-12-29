/* @layer renderer-app @kind types */
import type { HideRules } from '@rotp/play-modes';

type RuleGroup = 'round' | 'picture' | 'hider' | 'world' | 'points';

type ValueKind = 'word' | 'time' | 'number' | 'count' | 'size';

interface RuleChoice {
  id: string;
  group: RuleGroup;
  values: readonly string[];
  shows: ValueKind;
  read: (rules: HideRules) => string;
  write: (rules: HideRules, value: string) => HideRules;
}

export type { RuleChoice, RuleGroup, ValueKind };
