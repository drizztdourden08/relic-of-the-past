/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { writeSlotBlock } from '@rotp/game-core';
import { buildManualSave } from '@app/game/save-studio-build';
import type { BuildManualSave } from '../sub-components/ManualSaveDialog';
import type { SlotRef } from '../SaveStudio.type';
import { readSramImage } from './read-sram-image';

const useManualBuild = ({ profileId, slot }: SlotRef): BuildManualSave => useCallback<BuildManualSave>(async (block, place, name) => {
  const image = await readSramImage(profileId).catch(() => null);
  if (image === null) return { ok: false, failure: 'empty-file' };
  return buildManualSave({ sram: writeSlotBlock(image, slot, block), slot, place, name, profileId });
}, [profileId, slot]);

export { useManualBuild };
