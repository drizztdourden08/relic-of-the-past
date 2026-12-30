/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { COUNTED_CONDITIONS, GOAL_CONDITIONS, MOST_PIECES, NO_LIMIT } from './goal-numbers.constants';
import { isGoalTicked } from './is-goal-ticked';
import type { FieldValues } from '../setting-pattern';
import type { GoalCommon } from './goal.type';

const hasSeveral = ({ conditions }: FieldValues): boolean => Array.isArray(conditions) && conditions.length > 1;

const endsWithGanon = (values: FieldValues): boolean =>
  isGoalTicked('ganon')(values) && !(hasSeveral(values) && values['fulfil'] === 'some');

const hasCount = (values: FieldValues): boolean => COUNTED_CONDITIONS.some((condition) => isGoalTicked(condition)(values));

const GOAL_FIELDS: GoalCommon = {
  conditions: {
    kind: 'ticks', label: msg('randomizer-world:block.goal.conditions'), start: ['ganon'],
    of: GOAL_CONDITIONS.map((value) => ({ value, label: msg(`randomizer-world:block.goal.${value}`) })),
  },
  fulfil: {
    kind: 'pick', label: msg('randomizer-world:block.goal.fulfil'), start: 'all', shown: hasSeveral,
    of: [
      { value: 'all', label: msg('randomizer-world:block.goal.fulfil.all') },
      { value: 'some', label: msg('randomizer-world:block.goal.fulfil.some') },
    ],
  },
  some: {
    kind: 'range', label: msg('randomizer-world:block.goal.some'), min: 1, max: 5, start: [2, 2],
    shown: (values) => hasSeveral(values) && values['fulfil'] === 'some',
  },
  needed: { kind: 'range', label: msg('randomizer-world:block.goal.needed'), min: 1, max: MOST_PIECES, start: [20, 20], shown: isGoalTicked('pieces') },
  hidden: {
    kind: 'range', label: msg('randomizer-world:block.goal.hidden'), help: msg('randomizer-world:block.goal.hidden.help'),
    min: 1, max: MOST_PIECES, start: [30, 30], shown: isGoalTicked('pieces'),
  },
  where: {
    kind: 'pick', label: msg('randomizer-world:block.goal.where'), start: 'any', shown: isGoalTicked('pieces'),
    of: [
      { value: 'any', label: msg('randomizer-world:block.goal.where.any') },
      { value: 'own', label: msg('randomizer-world:block.goal.where.own') },
    ],
  },
  on_boss: { kind: 'switch', label: msg('randomizer-world:block.goal.on-boss'), start: true, shown: isGoalTicked('pieces') },
  per_dungeon: {
    kind: 'number', label: msg('randomizer-world:block.goal.per-dungeon'), min: NO_LIMIT, max: 10, start: NO_LIMIT, shown: isGoalTicked('pieces'),
    valueText: (value) => (value === NO_LIMIT ? msg('randomizer-world:block.goal.per-dungeon.none') : String(value)),
  },
  crystals: { kind: 'range', label: msg('randomizer-world:block.goal.crystals'), min: 1, max: 7, start: [7, 7], shown: isGoalTicked('crystals') },
  pendants: { kind: 'range', label: msg('randomizer-world:block.goal.pendants'), min: 1, max: 3, start: [3, 3], shown: isGoalTicked('pendants') },
  bosses: { kind: 'range', label: msg('randomizer-world:block.goal.bosses'), min: 1, max: 12, start: [12, 12], shown: isGoalTicked('bosses') },
  bosses_of: {
    kind: 'pick', label: msg('randomizer-world:block.goal.bosses-of'), start: 'all', shown: isGoalTicked('bosses'),
    of: [
      { value: 'all', label: msg('randomizer-world:block.goal.bosses-of.all') },
      { value: 'light', label: msg('randomizer-world:block.goal.bosses-of.light') },
      { value: 'dark', label: msg('randomizer-world:block.goal.bosses-of.dark') },
    ],
  },
  end: {
    kind: 'pick', label: msg('randomizer-world:block.goal.end'), start: 'at-once', shown: (values) => !endsWithGanon(values),
    of: [
      { value: 'at-once', label: msg('randomizer-world:block.goal.end.at-once') },
      { value: 'sage', label: msg('randomizer-world:block.goal.end.sage') },
    ],
  },
  counter: {
    kind: 'switch', label: msg('randomizer-world:block.goal.counter'), help: msg('randomizer-world:block.goal.counter.help'), start: true,
    shown: hasCount,
  },
};

export { GOAL_FIELDS };
