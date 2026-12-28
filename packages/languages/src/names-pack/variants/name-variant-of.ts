/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { PackNames } from '../../messages/names';
import { getNamesPack } from '../store';
import { hashText } from './hash-text';
import { BAKE_RULES, MISSING_PACK, VARIANT_MARK } from './variants.constants';
import type { NameVariant } from './variants.type';

const nameVariantOf = async (files: FileStore, setId: string, packIds: readonly string[]): Promise<NameVariant | null> => {
  if (packIds.length === 0) return null;
  const packs: PackNames[] = [];
  const missing: string[] = [];
  const parts: string[] = [BAKE_RULES];
  for (const id of packIds) {
    const pack = await getNamesPack(files, id);
    parts.push(id, pack ? JSON.stringify(pack) : MISSING_PACK);
    if (pack) packs.push({ id: pack.id, declares: pack.declares, values: pack.values });
    else missing.push(id);
  }
  return { code: `${setId}${VARIANT_MARK}${hashText(parts.join('\n'))}`, packs, missing };
};

export { nameVariantOf };
