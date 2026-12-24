/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { blockInventory } from '@rotp/navigation';
import { recordNameMatches } from '@app/game/record-text';
import { checkRefusals } from '../../../behavior/check-refusals';
import { useCompletedChecks } from '../../../behavior/useCompletedChecks';
import type { StoryGroup } from '../StoryTab.type';
import { storyRows } from './story-rows';

const useStoryRows = (block: Uint8Array, search: string, group: StoryGroup) => {
  const completed = useCompletedChecks(block);
  const rows = useMemo(
    () => storyRows({ completed, inventory: blockInventory(block), refusals: checkRefusals(block, completed) }),
    [block, completed],
  );
  const shown = useMemo(() => rows.filter((row) => (
    (group === 'all' || row.group === group) && (search === '' || recordNameMatches('check', row.check, search))
  )), [rows, search, group]);
  return { rows, shown };
};

export { useStoryRows };
