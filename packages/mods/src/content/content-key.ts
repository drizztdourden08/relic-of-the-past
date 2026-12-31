/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { MODS_DIR } from '../read/read-mod.constants';
import type { FoundMod } from '../read/read-mod.type';

const contentKey = async (files: FileStore, { id, manifest }: FoundMod): Promise<string> => {
  const parts = await Promise.all(manifest.adds.content.map(async ({ file }) => {
    const stat = await files.stat(`${MODS_DIR}/${id}/${file}`).catch(() => null);
    return `${file} ${stat?.bytes ?? 0} ${stat?.mtimeMs ?? 0}`;
  }));
  return [manifest.version, ...parts].join('\n');
};

export { contentKey };
