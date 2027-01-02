/* @layer bridge-wasm @kind logic */
import { createWorkerMaker } from '../../worker-maker';
import type { RoomEdit, RoomScene } from './room-scene.type';

const requestRoomEdit = createWorkerMaker<RoomEdit, RoomScene>({
  open: () => new Worker(new URL('./room-edit-worker.ts', import.meta.url), { type: 'module' }),
  make: () => null,
});

export { requestRoomEdit };
