/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { OpenedRmod } from '../archive/rmod.type';
import { MOD_MANIFEST_FILE } from '../manifest/mod-manifest.constants';
import { MODS_DIR } from '../read/read-mod.constants';

const foldersOf = (names: readonly string[]): string[] =>
  [...new Set(names.flatMap((name) => name.split('/').slice(0, -1).map((_, at, parts) => parts.slice(0, at + 1).join('/'))))].sort();

const unpackMod = async (files: FileStore, { mod, files: packed }: OpenedRmod): Promise<void> => {
  const root = `${MODS_DIR}/${mod.id}`;
  await files.remove(root).catch(() => undefined);
  await files.mkdir(root);
  for (const folder of foldersOf([...packed.keys()])) await files.mkdir(`${root}/${folder}`);
  for (const [name, bytes] of packed) if (name !== MOD_MANIFEST_FILE) await files.writeBytes(`${root}/${name}`, bytes);
  const manifest = packed.get(MOD_MANIFEST_FILE);
  if (manifest !== undefined) await files.writeBytes(`${root}/${MOD_MANIFEST_FILE}`, manifest);
};

export { unpackMod };
