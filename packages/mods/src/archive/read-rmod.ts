/* @layer packages @kind logic */
import { sha256Hex } from '@drizztdourden08/brock-core';
import { bytesReader, entryData, readZipDirectory } from '@rotp/hub-contracts';
import { MOD_MANIFEST_FILE } from '../manifest/mod-manifest.constants';
import { parseModManifest } from '../manifest/parse-mod-manifest';
import { ModReadError } from '../read/mod-read-error';
import { readMod } from '../read/read-mod';
import type { FoundMod } from '../read/read-mod.type';
import { filesIn } from './files-in';
import { refuseEntries } from './refuse-entries';
import { RMOD_LIMITS, ZIP_MARK } from './rmod.constants';
import type { OpenedRmod } from './rmod.type';

const damaged = (detail: string) => (): never => { throw new ModReadError({ kind: 'damaged', detail }); };

const unpack = async (bytes: Uint8Array): Promise<Map<string, Uint8Array>> => {
  const source = bytesReader(bytes);
  const entries = (await readZipDirectory(source).catch(damaged(''))).filter(({ name }) => !name.endsWith('/'));
  refuseEntries(entries);
  const files = new Map<string, Uint8Array>();
  for (const entry of entries) files.set(entry.name, await entryData(source, entry).catch(damaged(entry.name)));
  return files;
};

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
  if (ZIP_MARK.some((mark, at) => bytes[at] !== mark)) throw new ModReadError({ kind: 'not-a-mod' });
  if (bytes.length > RMOD_LIMITS.bytes) throw new ModReadError({ kind: 'too-large', detail: '' });
  const files = await unpack(bytes);
  return { mod: await modIn(files), sha256: await sha256Hex(bytes), bytes, files };
};

export { readRmod };
