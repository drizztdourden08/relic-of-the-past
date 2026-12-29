/* @layer shared-game @kind logic */
import { TRICK_LOGIC_GROUPS } from './trick-groups.constants';
import type { BlockSetting } from '../setting-pattern';

const tricksOfSetting = ({ common }: BlockSetting): readonly string[] => TRICK_LOGIC_GROUPS.flatMap(({ id, tricks }) => {
  const kept = common[`${id}-which`];
  return common[id] === true && Array.isArray(kept) ? tricks.filter((trick) => kept.includes(trick)) : [];
});

export { tricksOfSetting };
