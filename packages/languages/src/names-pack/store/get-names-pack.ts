/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { namePreset } from '../../data/name-presets';
import { isNamePack } from '../is-name-pack';
import { MAX_NAMES_JSON_BYTES } from '../names-pack.constants';
import type { NamePack } from '../names-pack.type';
import { isValidPackId } from './is-valid-pack-id';
import { namesPackFile } from './names-pack-file';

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
