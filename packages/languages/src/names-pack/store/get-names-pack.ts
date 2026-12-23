/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { namePreset } from '../../data/name-presets';
import type { NamePack } from '../names-pack.type';
import { isNamePack } from '../validate-names-pack';
import { isValidPackId, namesPackFile } from './names-pack-paths';
import { MAX_NAMES_JSON_BYTES } from './names-store.constants';

const parse = (bytes: Uint8Array): unknown => {
  try {
    return JSON.parse(new TextDecoder().decode(bytes)) as unknown;
  } catch {
    return null;
  }
};

const getNamesPack = async (files: FileStore, id: string): Promise<NamePack | null> => {
  if (!isValidPackId(id)) return null;
  const preset = namePreset(id);
  if (preset) return preset;
  const bytes = await files.readBytes(namesPackFile(id)).catch(() => null);
  if (!bytes || bytes.length > MAX_NAMES_JSON_BYTES) return null;
  const parsed = parse(bytes);
  return isNamePack(parsed) ? { ...parsed, id } : null;
};

export { getNamesPack };
