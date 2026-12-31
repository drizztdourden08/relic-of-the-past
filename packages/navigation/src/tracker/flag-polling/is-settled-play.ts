/* @layer bridge-wasm @kind logic */
import { itemAt } from '../../checked-access';
import { playMoment } from '../dungeon-notices';
import { SAVE_DUNG_INFO_RAM } from './flag-polling.constants';
import { isSaveOpen } from './is-save-open';

const isSettledPlay = (heap: Uint8Array, roomPtr: number, owPtr: number): boolean =>
  isSaveOpen(roomPtr, owPtr) && playMoment((address) => itemAt(heap, roomPtr - SAVE_DUNG_INFO_RAM + address)) === 'settled';

export { isSettledPlay };
