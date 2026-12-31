/* @layer packages @kind logic */
import { issueInEnglish, tryLoadPiece } from '@rotp/hud';
import type { HudPiece } from '@rotp/hud';
import { unsafeTextIn } from '@rotp/packs';
import type { ModManifest } from '../manifest/mod-manifest.type';
import { ModReadError } from '../read/mod-read-error';
import { readModFile } from '../read/read-mod-file';
import { MOD_TEXT_BYTES } from '../read/read-mod.constants';
import type { ModFiles } from '../read/read-mod.type';

const jsonIn = (file: string, text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new ModReadError({ kind: 'not-json', detail: `${file}: ${error instanceof Error ? error.message : String(error)}` });
  }
};

const readHudParts = (files: ModFiles, { id, adds }: ModManifest): Promise<HudPiece[]> => {
  const names = Object.keys(adds.values);
  const isText = (name: string): boolean => typeof adds.values[name] === 'string';
  const known = { numbers: names.filter((name) => !isText(name)), texts: names.filter(isText) };
  return Promise.all(adds.hud.map(async ({ id: part, file, at }): Promise<HudPiece> => {
    const value = jsonIn(file, await readModFile(files, id, file, MOD_TEXT_BYTES));
    const unsafe = unsafeTextIn(value);
    if (unsafe !== null) throw new ModReadError({ kind: 'bad-content', detail: `${file}: ${unsafe}` });
    const loaded = tryLoadPiece(value, known);
    if (!loaded.ok) throw new ModReadError({ kind: 'bad-content', detail: `${file}: ${loaded.issue === null ? '' : issueInEnglish(loaded.issue)}` });
    return { id: `${id}-${part}`, at, node: loaded.node };
  }));
};

export { readHudParts };
