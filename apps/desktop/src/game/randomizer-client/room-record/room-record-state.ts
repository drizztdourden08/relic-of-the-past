/* @layer bridge-wasm @kind logic */
import type { RoomRecordState } from './room-record-state.type';

const roomRecordState: RoomRecordState = { placement: null, checked: new Set(), gifts: [] };

export { roomRecordState };
