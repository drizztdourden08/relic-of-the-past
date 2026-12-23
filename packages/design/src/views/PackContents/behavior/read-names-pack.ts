/* @layer renderer-components @kind logic */
import { readNamePack } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import type { PackSource } from '../../../packs/pack-source.type';

const readNamesPack = async (source: PackSource): Promise<NamePack> => {
  const { pack } = await readNamePack(await source.range(0, source.bytes));
  return pack;
};

export { readNamesPack };
