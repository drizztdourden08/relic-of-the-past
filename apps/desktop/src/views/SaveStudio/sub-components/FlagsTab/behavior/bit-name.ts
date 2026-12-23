/* @layer renderer-components @kind logic */
import { checkName } from '@app/game/record-text';
import type { FlagRow } from '../FlagsTab.type';
import { bitOwners } from './bit-owners';
import { genericBitName } from './generic-bit-name';

/** The name of a bit: the record that owns it, else its generic meaning. */
const bitName = (row: Pick<FlagRow, 'source' | 'index'>, mask: number): string => {
  const owner = bitOwners(row).get(mask);
  return owner === undefined ? genericBitName(row, mask) : checkName(owner);
};

export { bitName };
