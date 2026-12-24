/* @layer renderer-components @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import { SRAM_BYTES, copySlotBetween } from '@rotp/game-core';
import type { SramSlot } from '@rotp/game-core';
import { EXPORT_EXTENSION, EXPORT_SLOT } from '../SaveStudio.constants';
import type { ExportResult } from '../SaveStudio.type';

const exportName = (name: string | null): string => {
  const stem = (name ?? '').replace(/[^\w.-]+/g, '_');
  return `${stem.length > 0 ? stem : 'file'}.${EXPORT_EXTENSION}`;
};

const exportSlot = async (sram: Uint8Array, slot: SramSlot, name: string | null): Promise<ExportResult | null> => {
  const image = copySlotBetween(sram, slot, new Uint8Array(SRAM_BYTES), EXPORT_SLOT);
  if (image === null) return null;
  const fileName = exportName(name);
  const result = await getPlatform().filePicker.saveFile({ name: fileName, bytes: image, extensions: [EXPORT_EXTENSION] });
  return { saved: result.saved, name: result.name ?? fileName, error: result.error ?? null };
};

export { exportSlot };
