/* @layer shared-asset-extraction @kind logic */
import type { RomData } from '../rom/rom-types';
import { decompress as lzDecompress } from '../compression/lz-decompress';

const readEnemyDamageClasses = (rom: RomData): number[] => {
  const [packed] = lzDecompress(0x83e800, address => rom.getByte(address), true, true);
  return Array.from(packed).flatMap(pair => [pair >> 4, pair & 0xf]);
};

export { readEnemyDamageClasses };
