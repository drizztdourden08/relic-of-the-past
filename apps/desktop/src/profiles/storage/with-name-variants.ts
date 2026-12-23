/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { addNameVariants } from '@rotp/languages';
import type { SetBakeInput } from '@rotp/languages';
import { namePackUses } from './name-pack-uses';

const withNameVariants = async (
  files: FileStore, inputs: SetBakeInput[], romFile: string, warn: (message: string) => void,
): Promise<SetBakeInput[]> => {
  try {
    return await addNameVariants(files, inputs, await namePackUses(files, romFile), warn);
  } catch (err) {
    warn(`Names packs left out of the bake: ${err instanceof Error ? err.message : String(err)}`);
    return inputs;
  }
};

export { withNameVariants };
