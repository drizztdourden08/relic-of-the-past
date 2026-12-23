/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { applyWrites, checkWritesOf } from '../writers';
import { grantItem } from './grant-item';
import { SILENT_REFUSALS } from './presets.constants';
import type { PresetWork } from './preset.type';

/**
 * Collects one check in the working copy: its fact is marked and its items of the normal
 * game are handed over. A check the file already holds changes nothing. A check whose fact
 * cannot be written is noted and still hands its items over.
 */
const collectCheck = (work: PresetWork, check: CheckRecord): void => {
  if (work.handled.has(check.id)) return;
  work.handled.add(check.id);
  const plan = checkWritesOf(check, work.scratch, true);
  if ('refusal' in plan) {
    if (SILENT_REFUSALS.includes(plan.refusal)) return;
    work.refused.push({ checkId: check.id, refusal: plan.refusal });
  } else {
    if (plan.writes.length === 0) return;
    applyWrites(work.scratch, plan.writes);
  }
  for (const itemId of check.vanillaItemIds) grantItem(work.scratch, itemId);
};

export { collectCheck };
