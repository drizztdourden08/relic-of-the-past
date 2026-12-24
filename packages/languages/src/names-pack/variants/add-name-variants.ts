/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { SetBakeInput } from '../../messages';
import { nameVariantOf } from './name-variant-of';
import { MAX_VARIANTS } from './variants.constants';
import type { NamePackUse } from './variants.type';

const addNameVariants = async (
  files: FileStore, inputs: SetBakeInput[], uses: readonly NamePackUse[], onWarn: (message: string) => void,
): Promise<SetBakeInput[]> => {
  const variants = new Map<string, SetBakeInput>();
  for (const use of uses) {
    const input = inputs.find((one) => one.set.id === use.setId);
    const variant = input ? await nameVariantOf(files, use.setId, use.packs) : null;
    if (!input || !variant || variants.has(variant.code)) continue;
    if (variants.size >= MAX_VARIANTS) {
      onWarn(`More than ${MAX_VARIANTS} combinations of a language set and names packs are in use. The rest play with their set's own names.`);
      break;
    }
    if (variant.missing.length > 0) onWarn(`Names packs not found and left out of "${use.setId}": ${variant.missing.join(', ')}`);
    variants.set(variant.code, { ...input, namePacks: variant.packs, code: variant.code });
  }
  return [...inputs, ...variants.values()];
};

export { addNameVariants };
