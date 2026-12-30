/* @layer shared-game @kind constants */
import { heartsForNode } from '../../fight-rules';
import { compileRule } from '../../rule-eval';
import type { RuleEntry } from '../../rule-entry.type';

const LIGHT_ENTRANCES = [
  'Eastern Palace', 'Desert Palace Entrance (West)', 'Desert Palace Entrance (South)', 'Desert Palace Entrance (East)',
  'Desert Palace Entrance (North)', 'Agahnims Tower', 'Tower of Hera',
] as const;

const DARK_ENTRANCES = [
  'Palace of Darkness', 'Swamp Palace', 'Ice Palace', 'Thieves Town', 'Skull Woods First Section Hole (East)',
  'Skull Woods First Section Hole (West)', 'Skull Woods First Section Hole (North)', 'Skull Woods First Section Door',
  'Skull Woods Second Section Door (East)', 'Skull Woods Second Section Hole', 'Skull Woods Second Section Door (West)',
  'Skull Woods Final Section', 'Misery Mire', 'Ganons Tower', 'Turtle Rock', 'Dark Death Mountain Ledge (East)',
  'Dark Death Mountain Ledge (West)', 'Turtle Rock Isolated Ledge Entrance',
] as const;

const DUNGEON_DANGERS: readonly RuleEntry[] = [
  ...LIGHT_ENTRANCES.map((target): RuleEntry =>
    ({ kind: 'exit', target, mode: 'add', rule: compileRule(heartsForNode('light')) })),
  ...DARK_ENTRANCES.map((target): RuleEntry =>
    ({ kind: 'exit', target, mode: 'add', rule: compileRule(heartsForNode('dark')) })),
];

const PALACE_DANGERS: readonly RuleEntry[] = [
  { kind: 'exit', target: 'Palace of the Four Sword', mode: 'add', rule: compileRule(heartsForNode('dark')) },
];

export { DUNGEON_DANGERS, PALACE_DANGERS };
