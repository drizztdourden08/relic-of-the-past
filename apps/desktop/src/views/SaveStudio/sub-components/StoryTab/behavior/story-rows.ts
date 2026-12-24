/* @layer renderer-components @kind logic */
import { all, evaluateRequirement } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import { canBeMet } from '@rotp/navigation';
import { checkName } from '@app/game/record-text';
import { TAB_GROUP } from '../StoryTab.constants';
import type { StoryRowModel, StoryState } from '../StoryTab.type';
import { requirementText } from './requirement-text';

const rowOf = (check: CheckRecord, { completed, inventory, refusals }: StoryState): StoryRowModel => {
  const { requirements, eventGroup } = check;
  const met = requirements === undefined || evaluateRequirement(requirements, inventory, completed);
  return {
    check,
    name: checkName(check),
    group: eventGroup === undefined ? 'story' : TAB_GROUP[eventGroup],
    done: completed.has(check.id),
    refusal: refusals.get(check.id) ?? null,
    needs: requirementText(requirements),
    met,
    fillable: !met && canBeMet(requirements),
  };
};

const storyRows = (state: StoryState): StoryRowModel[] => all('check').filter(({ kind }) => kind === 'event').map((check) => rowOf(check, state));

export { storyRows };
