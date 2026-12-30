/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { fieldValueIs } from '../setting-pattern';
import { GOAL_CONDITIONS, NUMBER_OF } from './goal-numbers.constants';
import { isGoalTicked } from './is-goal-ticked';
import type { BlockSetting, FieldValue } from '../setting-pattern';

const spanOf = (value: FieldValue | undefined): string => {
  if (value === undefined || !fieldValueIs.range(value)) return '';
  const [from, to] = value;
  return from === to ? String(from) : `${from}-${to}`;
};

const goalPreview = ({ common }: BlockSetting): readonly Text[] => {
  const ticked = GOAL_CONDITIONS.filter((condition) => isGoalTicked(condition)(common));
  const wins = ticked.length === 0 ? (['ganon'] as const) : ticked;
  const wanted = (): string => wins.map((condition) => {
    const name = optionText(msg(`randomizer-world:block.goal.${condition}`));
    const number = NUMBER_OF[condition];
    return number === undefined ? name : `${name}: ${spanOf(common[number])}`;
  }).join(', ');
  const isSome = common['fulfil'] === 'some' && wins.length > 1;
  return [
    isSome
      ? msg('randomizer-world:block.goal.preview.some', { some: spanOf(common['some']), get wanted() { return wanted(); } })
      : msg('randomizer-world:block.goal.preview.all', { get wanted() { return wanted(); } }),
    ...(ticked.includes('pieces') ? [msg('randomizer-world:block.goal.preview.hidden', { hidden: spanOf(common['hidden']) })] : []),
    ...(wins.includes('ganon') && wins.length > 1 ? [msg('randomizer-world:block.goal.preview.ganon-last')] : []),
  ];
};

export { goalPreview };
