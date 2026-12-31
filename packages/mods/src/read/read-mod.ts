/* @layer packages @kind logic */
import { readHudParts } from '../hud/read-hud-parts';
import { MOD_MANIFEST_FILE } from '../manifest/mod-manifest.constants';
import { parseModManifest } from '../manifest/parse-mod-manifest';
import { ModReadError } from './mod-read-error';
import { readModFile } from './read-mod-file';
import { readModLines } from '../lines/read-mod-lines';
import { readModItems } from '../items/read-mod-items';
import { readModPeople } from '../people/read-mod-people';
import { readModRooms } from '../rooms/read-mod-rooms';
import { readModTables } from '../tables/read-mod-tables';
import { readModTexts } from './read-mod-texts';
import { MODS_DIR, MOD_SCRIPT_BYTES } from './read-mod.constants';
import type { FoundMod, ModFiles, ReadMod } from './read-mod.type';

const readAll = async (files: ModFiles, id: string, text: string): Promise<FoundMod> => {
  const read = parseModManifest(text);
  if (!read.ok) throw new ModReadError(read.problem);
  const { manifest } = read;
  if (manifest.id !== id) throw new ModReadError({ kind: 'wrong-folder', detail: manifest.id });
  const script = (file: string): Promise<string> => readModFile(files, id, file, MOD_SCRIPT_BYTES);
  const pages = await Promise.all(manifest.adds.pages.map(async (page): Promise<[string, string]> => [page.id, await script(page.script)]));
  for (const { file } of manifest.adds.content) if (!await files.exists(`${MODS_DIR}/${id}/${file}`)) throw new ModReadError({ kind: 'missing-file', detail: file });
  if (manifest.picture !== undefined && !await files.exists(`${MODS_DIR}/${id}/${manifest.picture}`)) throw new ModReadError({ kind: 'missing-file', detail: manifest.picture });
  const lines = await readModLines(files, id, manifest.lines);
  const rooms = await readModRooms(files, id, manifest);
  return {
    id,
    manifest,
    app: manifest.app === undefined ? null : await script(manifest.app),
    rules: manifest.rules === undefined ? null : await script(manifest.rules),
    pages: Object.fromEntries(pages),
    hud: await readHudParts(files, manifest),
    texts: await readModTexts(files, id, manifest.texts),
    lines,
    rooms,
    people: await readModPeople(files, id, { names: manifest.people, lines }),
    items: await readModItems(files, id, { names: manifest.items, lines }),
    tables: await readModTables(files, id, manifest.tables),
  };
};

const readMod = async (files: ModFiles, id: string): Promise<ReadMod> => {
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
