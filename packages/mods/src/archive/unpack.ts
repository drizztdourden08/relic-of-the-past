/* @layer packages @kind logic */
import { bytesReader, entryData, readZipDirectory } from '@rotp/hub-contracts';
import { ModReadError } from '../read/mod-read-error';
import { refuseEntries } from './refuse-entries';
import { RMOD_LIMITS, ZIP_MARK } from './rmod.constants';

const damaged = (detail: string) => (): never => { throw new ModReadError({ kind: 'damaged', detail }); };

const unpack = async (bytes: Uint8Array): Promise<Map<string, Uint8Array>> => {
  if (ZIP_MARK.some((mark, at) => bytes[at] !== mark)) throw new ModReadError({ kind: 'not-a-mod' });
  if (bytes.length > RMOD_LIMITS.bytes) throw new ModReadError({ kind: 'too-large', detail: '' });
  const source = bytesReader(bytes);
  const entries = (await readZipDirectory(source).catch(damaged(''))).filter(({ name }) => !name.endsWith('/'));
  refuseEntries(entries);
  const files = new Map<string, Uint8Array>();
  for (const entry of entries) files.set(entry.name, await entryData(source, entry).catch(damaged(entry.name)));
  return files;
};

export { unpack };
