/* @layer packages @kind logic */
import { ModReadError } from './mod-read-error';
import { MODS_DIR } from './read-mod.constants';
import type { ModFiles } from './read-mod.type';

const readModFile = async (files: ModFiles, id: string, file: string, maxBytes: number): Promise<string> => {
  const text = await files.readText(`${MODS_DIR}/${id}/${file}`).catch(() => null);
  if (text === null) throw new ModReadError({ kind: 'missing-file', detail: file });
  if (text.length > maxBytes) throw new ModReadError({ kind: 'too-large', detail: file });
  return text;
};

export { readModFile };
