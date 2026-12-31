/* @layer renderer-app @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import { RMOD_EXTENSION } from '@rotp/mods';
import type { PackedMod } from '@rotp/mods';

const savePacked = async ({ bytes, fileName }: PackedMod): Promise<string | null> => {
  const { saved, name, error } = await getPlatform().filePicker.saveFile({ name: fileName, bytes, extensions: [RMOD_EXTENSION] });
  if (error !== undefined) throw new Error(error);
  return saved ? name ?? fileName : null;
};

export { savePacked };
