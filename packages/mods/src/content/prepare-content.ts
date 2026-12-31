/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { modFilesPath } from '../library/mod-files-path';
import { ModReadError } from '../read/mod-read-error';
import { MODS_DIR } from '../read/read-mod.constants';
import type { FoundMod } from '../read/read-mod.type';
import { CLAIMS_IN } from './claims-in.constants';
import { dropContent } from './drop-content';
import { keptContent } from './kept-content';
import { CONTENT_FILE, MOD_PACK_MARK } from './mod-content.constants';
import type { ModContent, ModPack } from './mod-content.type';
import { PUT_PACK } from './put-pack.constants';

const keyOf = async (files: FileStore, { id, manifest }: FoundMod): Promise<string> => {
  const parts = await Promise.all(manifest.adds.content.map(async ({ file }) => {
    const stat = await files.stat(`${MODS_DIR}/${id}/${file}`).catch(() => null);
    return `${file} ${stat?.bytes ?? 0} ${stat?.mtimeMs ?? 0}`;
  }));
  return [manifest.version, ...parts].join('\n');
};

const putAll = async (files: FileStore, { id, manifest }: FoundMod): Promise<Omit<ModContent, 'key'>> => {
  const packs: ModPack[] = [];
  const claims: string[] = [];
  for (const [at, { kind, file }] of manifest.adds.content.entries()) {
    const bytes = await files.readBytes(`${MODS_DIR}/${id}/${file}`);
    if (bytes === null) throw new ModReadError({ kind: 'missing-file', detail: file });
    packs.push({ kind, id: await PUT_PACK[kind](files, `${MOD_PACK_MARK}${id}-${at}`, bytes) });
    claims.push(...await CLAIMS_IN[kind](bytes));
  }
  return { packs, claims: [...new Set(claims)] };
};

const prepareContent = async (files: FileStore, mod: FoundMod): Promise<ModContent> => {
  const { id, manifest: { adds } } = mod;
  const kept = await keptContent(files, id);
  const key = await keyOf(files, mod);
  if (kept.key === key || (adds.content.length === 0 && kept.packs.length === 0)) return kept;
  await dropContent(files, id);
  const content: ModContent = { key, ...await putAll(files, mod) };
  await files.mkdir(modFilesPath(id));
  await files.writeText(modFilesPath(id, CONTENT_FILE), JSON.stringify(content));
  return content;
};

export { prepareContent };
