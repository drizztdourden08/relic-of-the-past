/* @layer shared-game @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { CAPACITY_POND_NOTES } from './capacity-pond-notes.constants';
import { anyFedFamilyInPool } from './any-fed-family-in-pool';
import { isPondActive } from './is-pond-active';
import type { CapacityPondSelection } from './capacity-pond-rule.type';

const capacityPondNotesOf = (selection: CapacityPondSelection): readonly string[] => {
  if (!selection.enabled) return [optionText(CAPACITY_POND_NOTES.off)];
  const { retroBow } = selection;
  const notes: Message[] = [];
  if (isPondActive(selection.pond))
    notes.push(retroBow ? CAPACITY_POND_NOTES.forcedInPoolRetro : CAPACITY_POND_NOTES.forcedInPool);
  if (anyFedFamilyInPool(selection))
    notes.push(retroBow ? CAPACITY_POND_NOTES.modeUnavailableRetro : CAPACITY_POND_NOTES.modeUnavailable);
  return notes.map((note) => optionText(note));
};

export { capacityPondNotesOf };
