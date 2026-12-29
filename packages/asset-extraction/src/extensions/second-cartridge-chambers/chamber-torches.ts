/* @layer shared-asset-extraction @kind logic */
import { bankedRoomId } from '../second-cartridge-bank';
import { inRoom } from './in-room';
import { LIST_END, ROOM_SIDE, WORD_BYTES } from './second-cartridge-chambers.constants';
import { SIDE_CHAMBERS } from './side-chambers.constants';

const chamberTorches = (): number[] => SIDE_CHAMBERS.filter(({ torches }) => torches.length > 0).flatMap(({ id, origin, torches }) => [
  bankedRoomId(id),
  ...torches.map(torch => inRoom(origin, torch)).map(({ x, y }) => (y * ROOM_SIDE + x) * WORD_BYTES),
  LIST_END,
]);

export { chamberTorches };
