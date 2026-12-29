/* @layer shared-asset-extraction @kind logic */
import { itemAt } from '../../checked-read';
import type { DungeonRoomRecord, NativeDungeonLayer } from '../../dungeon/model';
import { VOID_CELL } from './chamber-shell.constants';
import { ROOM_SIDE } from './second-cartridge-chambers.constants';

const voidLayers = ({ layers }: DungeonRoomRecord): NativeDungeonLayer[] => {
  const at = VOID_CELL.y * ROOM_SIDE + VOID_CELL.x;
  return layers.map(layer => ({
    ...layer,
    gbaWords: new Uint16Array(layer.gbaWords.length).fill(itemAt(layer.gbaWords, at, 'Void cell')),
    snesWords: new Uint16Array(layer.snesWords.length).fill(itemAt(layer.snesWords, at, 'Void cell')),
    collision: new Uint8Array(layer.collision.length).fill(itemAt(layer.collision, at, 'Void cell')),
  }));
};

export { voidLayers };
