/* @layer package @kind types */
import type { HideRules } from './hide-rules.type';

type RefusalReason =
  | 'missing'
  | 'wrong-type'
  | 'not-a-choice'
  | 'not-whole'
  | 'too-small'
  | 'too-large'
  | 'too-few'
  | 'too-many'
  | 'twice'
  | 'not-growing'
  | 'whole-not-last'
  | 'after-last-step'
  | 'never-ends'
  | 'no-clue-at-all';

interface Limit {
  min: number;
  max: number;
}

interface RuleRefusal {
  field: string;
  reason: RefusalReason;
  limit?: Limit;
}

type Refuse = (field: string, reason: RefusalReason, limit?: Limit) => void;

type ParsedHideRules = { ok: true; rules: HideRules } | { ok: false; refusals: readonly RuleRefusal[] };

export type { Limit, ParsedHideRules, RefusalReason, Refuse, RuleRefusal };
