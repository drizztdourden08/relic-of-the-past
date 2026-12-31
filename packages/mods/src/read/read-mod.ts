/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { MOD_MANIFEST_FILE } from '../manifest/mod-manifest.constants';
import { parseModManifest } from '../manifest/parse-mod-manifest';
import { ModReadError } from './mod-read-error';
import { readModFile } from './read-mod-file';
import { readModLines } from '../lines/read-mod-lines';
import { readModRooms } from '../rooms/read-mod-rooms';
import { readModTexts } from './read-mod-texts';
import { MODS_DIR, MOD_SCRIPT_BYTES } from './read-mod.constants';
import type { FoundMod, ReadMod } from './read-mod.type';

const readAll = async (files: FileStore, id: string, text: string): Promise<FoundMod> => {
  const read = parseModManifest(text);
  if (!read.ok) throw new ModReadError(read.problem);
  const { manifest } = read;
  if (manifest.id !== id) throw new ModReadError({ kind: 'wrong-folder', detail: manifest.id });
  const script = (file: string): Promise<string> => readModFile(files, id, file, MOD_SCRIPT_BYTES);
  const pages = await Promise.all(manifest.adds.pages.map(async (page): Promise<[string, string]> => [page.id, await script(page.script)]));
  return {
    id,
    manifest,
    app: manifest.app === undefined ? null : await script(manifest.app),
    rules: manifest.rules === undefined ? null : await script(manifest.rules),
    pages: Object.fromEntries(pages),
    texts: await readModTexts(files, id, manifest.texts),
    lines: await readModLines(files, id, manifest.lines),
    rooms: await readModRooms(files, id, manifest.rooms),
  };
};

const readMod = async (files: FileStore, id: string): Promise<ReadMod> => {
  try {
    const text = await files.readText(`${MODS_DIR}/${id}/${MOD_MANIFEST_FILE}`).catch(() => null);
    if (text === null) return { ok: false, id, problem: { kind: 'no-manifest' } };
    return { ok: true, id, mod: await readAll(files, id, text) };
  } catch (error) {
    if (error instanceof ModReadError) return { ok: false, id, problem: error.problem };
    throw error;
  }
};

export { readMod };
