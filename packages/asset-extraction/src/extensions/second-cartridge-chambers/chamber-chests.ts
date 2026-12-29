/* @layer shared-asset-extraction @kind logic */
import { bankedRoomId } from '../second-cartridge-bank';
import { WORD_BYTES } from './second-cartridge-chambers.constants';
import { SIDE_CHAMBERS } from './side-chambers.constants';

const chamberChests = (): Buffer => Buffer.concat(SIDE_CHAMBERS.map(({ id, chestItem }) => {
  const record = Buffer.alloc(WORD_BYTES + 1);
  record.writeUInt16LE(bankedRoomId(id));
  record[WORD_BYTES] = chestItem;
  return record;
}));

export { chamberChests };
