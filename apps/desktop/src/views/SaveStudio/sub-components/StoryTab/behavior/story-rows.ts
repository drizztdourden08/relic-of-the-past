/* @layer renderer-components @kind logic */
import { all, evaluateRequirement } from '@rotp/game-data';
import type { CheckId, CheckRecord, ItemId } from '@rotp/game-data';
import { neededChecks } from '@rotp/navigation';
import type { WriteRefusal } from '@rotp/navigation';
import { checkName } from '@app/game/record-text';
import { TAB_GROUP } from '../StoryTab.constants';
import type { StoryRowModel } from '../StoryTab.type';
import { requirementText } from './requirement-text';

interface StoryState {
  completed: ReadonlySet<CheckId>;
  inventory: ReadonlySet<ItemId>;
  refusals: ReadonlyMap<CheckId, WriteRefusal>;
}

const rowOf = (check: CheckRecord, { completed, inventory, refusals }: StoryState): StoryRowModel => {
  const { requirements, eventGroup } = check;
  return {
    check,
    name: checkName(check),
    group: eventGroup === undefined ? 'story' : TAB_GROUP[eventGroup],
    done: completed.has(check.id),
    refusal: refusals.get(check.id) ?? null,
    needs: requirementText(requirements),
    met: requirements === undefined || evaluateRequirement(requirements, inventory, completed),
    missing: neededChecks(check, inventory, completed),
  };
};

/** One row per event record, in record order, with what the draft holds of it. */
const storyRows = (state: StoryState): StoryRowModel[] => all('check').filter(({ kind }) => kind === 'event').map((check) => rowOf(check, state));

export { storyRows };
