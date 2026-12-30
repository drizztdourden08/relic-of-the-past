/* @layer shared-game @kind logic */
import { TRICK_PASSAGES } from '../../../tricks/trick-passages.constants';
import { allOf } from '../../combinators';
import { compileRule } from '../../rule-eval';
import { option } from '../../rule-node-build';
import { PASSAGE_NEEDS } from './passage-needs.constants';
import { TRICK_LIMITS } from './trick-limits.constants';
import { TRICK_WAYS } from './trick-ways.constants';
import type { LogicTrickId } from '../../../tricks/trick-logic.type';
import type { Rule } from '../../../world.type';
import type { RuleEntry } from '../../rule-entry.type';

const whenAsked = (trick: LogicTrickId, needs: Rule): Rule => allOf(compileRule(option(`tricks.${trick}`, true)), needs);

const passageRule = (exit: string): Rule => {
  const needs = PASSAGE_NEEDS[exit];
  if (needs === undefined) throw new Error(`a trick passage has no rule: ${exit}`);
  return needs;
};

const trickRulesOf = (tricks: readonly LogicTrickId[]): readonly RuleEntry[] => [
  ...TRICK_PASSAGES.filter(({ trick }) => tricks.includes(trick)).map(({ trick, exit }): RuleEntry =>
    ({ kind: 'exit', target: exit, mode: 'set', rule: whenAsked(trick, passageRule(exit)) })),
  ...TRICK_WAYS.filter(({ trick }) => tricks.includes(trick)).map(({ trick, kind, target, needs }): RuleEntry =>
    ({ kind, target, mode: 'or', rule: whenAsked(trick, needs) })),
  ...TRICK_LIMITS.filter(({ trick }) => tricks.includes(trick)).map(({ target, mode, rule }): RuleEntry =>
    ({ kind: 'location', target, mode, rule })),
];

export { trickRulesOf };
