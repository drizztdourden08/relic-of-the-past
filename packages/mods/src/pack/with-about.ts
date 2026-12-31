/* @layer packages @kind logic */
import { textIn } from '../check/json/text-in';
import type { ModFileMap } from '../check/mod-finding.type';
import { MOD_MANIFEST_FILE } from '../manifest/mod-manifest.constants';
import { jsonOf } from '../manifest/json-of';
import type { PackAbout } from './pack-mod.type';
import { JSON_INDENT } from './with-about.constants';

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);

const withAbout = (files: ModFileMap, { picture, ...about }: PackAbout): Map<string, Uint8Array> => {
  const next = new Map(files);
  if (picture !== undefined) next.set(picture.file, picture.bytes);
  const read = jsonOf(textIn(files, MOD_MANIFEST_FILE) ?? '');
  if ('detail' in read || !isRecord(read.value)) return next;
  const { value } = read;
  const wanted = Object.entries({ ...about, picture: picture?.file }).filter(([name, one]) => one !== undefined && value[name] !== one);
  if (wanted.length === 0) return next;
  const manifest = { ...value, ...Object.fromEntries(wanted) };
  return next.set(MOD_MANIFEST_FILE, new TextEncoder().encode(`${JSON.stringify(manifest, null, JSON_INDENT)}\n`));
};

export { withAbout };
