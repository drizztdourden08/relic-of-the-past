/* @layer bridge-wasm @kind logic */
import { halvesOf } from '../height-scene';
import type { WorkerAnswer, WorkerSlip } from '../../worker-maker';
import { roomSceneInSteps } from './room-scene-in-steps';
import type { RoomEdit, RoomScene } from './room-scene.type';

addEventListener('message', ({ data: { id, tiles, sources } }: MessageEvent<WorkerSlip<RoomEdit>>) => {
  let made = roomSceneInSteps(tiles, sources, null)();
  while (typeof made === 'function') made = made();
  const { scene, base } = made, halves = scene.halves = halvesOf(scene);
  const arrays = [scene.surface, scene.plan, scene.marks, scene.tint, scene.glass, scene.added, halves?.surface, halves?.plan, base.heights, base.plan, base.normalX, base.normalY, base.faces];
  const transfer = new Set(arrays.flatMap((array) => array ? [array.buffer] : []));
  const answer: WorkerAnswer<RoomScene> = { id, built: made };
  postMessage(answer, { transfer: [...transfer] });
});
