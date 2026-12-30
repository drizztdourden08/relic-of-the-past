/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { rangeText } from '../setting-pattern';
import { GOAL_CONDITIONS, NUMBER_OF } from './goal-numbers.constants';
import { isGoalTicked } from './is-goal-ticked';
import type { BlockSetting } from '../setting-pattern';

const goalPreview = ({ common }: BlockSetting): readonly Text[] => {
  const ticked = GOAL_CONDITIONS.filter((condition) => isGoalTicked(condition)(common));
  const wins = ticked.length === 0 ? (['ganon'] as const) : ticked;
  const wanted = (): string => wins.map((condition) => {
    const name = optionText(msg(`randomizer-world:block.goal.${condition}`));
    const number = NUMBER_OF[condition];
    return number === undefined ? name : `${name}: ${rangeText(common[number])}`;
  }).join(', ');
  const isSome = common['fulfil'] === 'some' && wins.length > 1;
  return [
    isSome
      ? msg('randomizer-world:block.goal.preview.some', { some: rangeText(common['some']), get wanted() { return wanted(); } })
      : msg('randomizer-world:block.goal.preview.all', { get wanted() { return wanted(); } }),
    ...(ticked.includes('pieces') ? [msg('randomizer-world:block.goal.preview.hidden', { hidden: rangeText(common['hidden']) })] : []),
    ...(wins.includes('ganon') && wins.length > 1 ? [msg('randomizer-world:block.goal.preview.ganon-last')] : []),
  ];
};

export { goalPreview };
