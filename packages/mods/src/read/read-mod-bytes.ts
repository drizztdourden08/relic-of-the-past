/* @layer packages @kind logic */
import { ModReadError } from './mod-read-error';
import { MODS_DIR } from './read-mod.constants';
import type { ModFiles } from './read-mod.type';

const readModBytes = async (files: ModFiles, id: string, file: string, maxBytes: number): Promise<Uint8Array> => {
  const bytes = await files.readBytes(`${MODS_DIR}/${id}/${file}`).catch(() => null);
  if (bytes === null) throw new ModReadError({ kind: 'missing-file', detail: file });
  if (bytes.length > maxBytes) throw new ModReadError({ kind: 'too-large', detail: file });
  return bytes;
};

export { readModBytes };
