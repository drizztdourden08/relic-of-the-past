/* @layer shared-storage @kind logic */
import { NAMES_FILES } from '@rotp/hub-contracts';
import { isZip } from '@rotp/roms';
import { checkedPack } from './checked-pack';
import { NamesPackError } from './names-pack-error';
import { MAX_NAMES_FILE_BYTES } from './names-pack.constants';
import type { NamePackFile } from './names-pack.type';
import { readPackEntries } from './read-pack-entries';

const parseNames = (names: Uint8Array | null): unknown => {
  if (names === null) throw new NamesPackError('not-a-pack', `This archive has no ${NAMES_FILES.names}, so it is not a names pack.`);
  try {
    return JSON.parse(new TextDecoder().decode(names)) as unknown;
  } catch {
    throw new NamesPackError('damaged', `This pack's ${NAMES_FILES.names} is not valid JSON.`);
  }
};

const readNamePack = async (bytes: Uint8Array): Promise<NamePackFile> => {
  if (bytes.length > MAX_NAMES_FILE_BYTES) throw new NamesPackError('too-large', 'This names pack is too large.');
  if (!isZip(bytes)) throw new NamesPackError('not-a-pack', 'That file is not a names pack.');
  const { names, license } = await readPackEntries(bytes);
  return { pack: checkedPack(parseNames(names)), license: license === null ? '' : new TextDecoder().decode(license) };
};

export { readNamePack };
