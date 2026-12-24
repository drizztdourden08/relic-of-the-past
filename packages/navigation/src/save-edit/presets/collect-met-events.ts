/* @layer bridge-wasm @kind logic */
import { evaluateRequirement } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import { collectCheck } from './collect-check';
import { fileState } from './file-state';
import type { PresetWork } from './preset.type';

const metEvents = (work: PresetWork, events: readonly CheckRecord[]): CheckRecord[] => {
  const { inventory, completed } = fileState(work.scratch);
  return events.filter(({ id, requirements }) => (
    !work.handled.has(id) && (requirements === undefined || evaluateRequirement(requirements, inventory, completed))
  ));
};

const collectMetEvents = (work: PresetWork, events: readonly CheckRecord[]): void => {
  let next = metEvents(work, events);
  while (next.length > 0) {
    for (const event of next) collectCheck(work, event);
    next = metEvents(work, events);
  }
};

export { collectMetEvents };
