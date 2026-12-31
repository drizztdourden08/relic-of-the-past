/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { RMOD_EXTENSION } from '../archive/rmod.constants';
import type { OpenedRmod } from '../archive/rmod.type';
import { aboutMod } from './about-mod';
import { accessKeysOf } from './access-keys-of';
import { modFilesPath } from './mod-files-path';
import { EARLIER_KEPT } from './mod-library.constants';
import type { KeptVersion } from './mod-library.type';
import { unpackMod } from './unpack-mod';

const archiveOf = (id: string, version: string): string => modFilesPath(id, `${version}.${RMOD_EXTENSION}`);

const installMod = async (files: FileStore, opened: OpenedRmod): Promise<void> => {
  const { mod: { id, manifest }, sha256, bytes } = opened;
  const { kept } = await aboutMod.read(files, id);
  const now: KeptVersion = { version: manifest.version, sha256 };
  const all = [now, ...kept.filter(({ version }) => version !== manifest.version)];
  await files.mkdir(modFilesPath(id));
  await files.writeBytes(archiveOf(id, manifest.version), bytes);
  await unpackMod(files, opened);
  await aboutMod.write(files, id, { granted: accessKeysOf(manifest), kept: all.slice(0, EARLIER_KEPT + 1) });
  for (const { version } of all.slice(EARLIER_KEPT + 1)) await files.remove(archiveOf(id, version)).catch(() => undefined);
};

export { archiveOf, installMod };
