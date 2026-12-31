/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { ModReadError } from './mod-read-error';
import { MODS_DIR } from './read-mod.constants';

const readModFile = async (files: FileStore, id: string, file: string, maxBytes: number): Promise<string> => {
  const text = await files.readText(`${MODS_DIR}/${id}/${file}`).catch(() => null);
  if (text === null) throw new ModReadError({ kind: 'missing-file', detail: file });
  if (text.length > maxBytes) throw new ModReadError({ kind: 'too-large', detail: file });
  return text;
};

export { readModFile };
