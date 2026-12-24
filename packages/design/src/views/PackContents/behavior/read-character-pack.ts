/* @layer renderer-components @kind logic */
import { parseRsp } from '@rotp/packs';
import type { PlayerSheet } from '@rotp/game-data';
import { PackReadError } from '../../../packs/pack-read-error';
import type { PackSource } from '../../../packs/pack-source.type';

const readCharacterPack = async (source: PackSource): Promise<PlayerSheet> => {
  const sheet = await parseRsp(await source.range(0, source.bytes));
  if (!sheet) throw new PackReadError('character-damaged');
  return sheet;
};

export { readCharacterPack };
