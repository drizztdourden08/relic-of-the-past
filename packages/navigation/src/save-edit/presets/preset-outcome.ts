/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import { diffWrites, guardWrites } from '../writers';
import { fileState } from './file-state';
import { PRESET_LABEL_KEY } from './presets.constants';
import type { PresetPlan, PresetWork } from './preset.type';

/** What a finished working copy changes in the block: one change for the log, and what a person would name of it. */
const presetOutcome = (block: Uint8Array, { scratch, refused }: PresetWork): PresetPlan => {
  const before = fileState(block);
  const after = fileState(scratch);
  const checks = [...after.completed].filter((id) => !before.completed.has(id));
  const gained = new Set(checks);
  return {
    change: { cause: 'preset', labelKey: PRESET_LABEL_KEY, writes: guardWrites(diffWrites(block, scratch)) },
    items: [...after.inventory].filter((id) => !before.inventory.has(id)),
    checks,
    dungeonsDone: all('dungeon').filter(({ bossCheckId }) => bossCheckId !== undefined && gained.has(bossCheckId)).map(({ id }) => id),
    refused: refused.filter(({ checkId }) => !after.completed.has(checkId)),
  };
};

export { presetOutcome };
