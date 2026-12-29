/* @layer shared-asset-extraction @kind logic */
import { itemAt } from '../../checked-read';
import type { DungeonRoomRecord, NativeDungeonLayer } from '../../dungeon/model';
import { ROOM_SIDE } from './second-cartridge-chambers.constants';
import type { RoomPatch } from './second-cartridge-chambers.type';

type CellArrays = Pick<NativeDungeonLayer, 'collision' | 'gbaWords' | 'snesWords'>;

const copyCell = (target: CellArrays, at: number, source: CellArrays, from: number): void => {
  target.gbaWords[at] = itemAt(source.gbaWords, from, 'Chamber cell');
  target.snesWords[at] = itemAt(source.snesWords, from, 'Chamber cell');
  target.collision[at] = itemAt(source.collision, from, 'Chamber cell');
};

const copyBlock = (target: CellArrays, source: CellArrays, { from, to }: RoomPatch): void => {
  for (let y = 0; y < from.height; y++) {
    for (let x = 0; x < from.width; x++) {
      copyCell(target, (to.y + y) * ROOM_SIDE + to.x + x, source, (from.y + y) * ROOM_SIDE + from.x + x);
    }
  }
};

const patchedLayers = (
  room: DungeonRoomRecord, patches: readonly RoomPatch[], rooms: readonly DungeonRoomRecord[],
): NativeDungeonLayer[] => room.layers.map((layer, index) => {
  const target = {
    ...layer,
    gbaWords: Uint16Array.from(layer.gbaWords),
    snesWords: Uint16Array.from(layer.snesWords),
    collision: Uint8Array.from(layer.collision),
  };
  for (const patch of patches) {
    const source = rooms.find(({ id }) => id === patch.room);
    if (!source) throw new Error(`No room 0x${patch.room.toString(16)} to take cells from`);
    copyBlock(target, itemAt(source.layers, index, 'Chamber layer'), patch);
  }
  return target;
});

export { patchedLayers };
