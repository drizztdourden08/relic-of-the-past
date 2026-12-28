/* @layer bridge-wasm @kind logic */
import { itemAt } from '../../checked-access';
import { SAVE_DUNG_INFO_RAM } from '../flag-polling/flag-polling.constants';
import { SAVE_BLOCK_BYTES } from './dungeon-notices.constants';
import { liveDungeonOf } from './live-dungeon-of';
import { playMoment } from './play-moment';
import { settledDungeonState } from './settled-dungeon-state';
import type { DungeonSave } from './dungeon-notices.type';

const heapDungeonSave = (heap: Uint8Array, roomPtr: number): DungeonSave => {
  const ramAt = (address: number): number => itemAt(heap, roomPtr - SAVE_DUNG_INFO_RAM + address);
  const moment = playMoment(ramAt);
  if (moment === 'changing' && settledDungeonState.save !== null) return settledDungeonState.save;

  const block = heap.slice(roomPtr, roomPtr + SAVE_BLOCK_BYTES);
  const save: DungeonSave = {
    byteAt: (offset) => block[offset] ?? 0,
    live: liveDungeonOf(ramAt, moment),
  };
  settledDungeonState.save = moment === 'settled' ? save : null;
  return save;
};

export { heapDungeonSave };
