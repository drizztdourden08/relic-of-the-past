/* @layer packages @kind logic */
import { sha256Hex } from '@drizztdourden08/brock-core';
import { MOD_MANIFEST_FILE } from '../manifest/mod-manifest.constants';
import { parseModManifest } from '../manifest/parse-mod-manifest';
import { ModReadError } from '../read/mod-read-error';
import { readMod } from '../read/read-mod';
import type { FoundMod } from '../read/read-mod.type';
import { filesIn } from './files-in';
import type { OpenedRmod } from './rmod.type';
import { unpack } from './unpack';

const modIn = async (files: ReadonlyMap<string, Uint8Array>): Promise<FoundMod> => {
  const text = files.get(MOD_MANIFEST_FILE);
  if (text === undefined) throw new ModReadError({ kind: 'no-manifest' });
  const parsed = parseModManifest(new TextDecoder().decode(text));
  if (!parsed.ok) throw new ModReadError(parsed.problem);
  const read = await readMod(filesIn(parsed.manifest.id, files), parsed.manifest.id);
  if (!read.ok) throw new ModReadError(read.problem);
  return read.mod;
};

const readRmod = async (bytes: Uint8Array): Promise<OpenedRmod> => {
  const files = await unpack(bytes);
  return { mod: await modIn(files), sha256: await sha256Hex(bytes), bytes, files };
};

export { readRmod };
