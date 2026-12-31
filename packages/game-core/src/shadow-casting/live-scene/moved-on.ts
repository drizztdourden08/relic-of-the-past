/* @layer bridge-wasm @kind logic */
import { EMPTY_ROOM } from './live-scene.constants';
import type { Arrival, RoomState } from './live-scene.type';

const movedOn = (state: RoomState, index: number, arrival: Arrival): void => {
  const { scene, words, fires, strength, lastTime, flames } = state;
  const before = scene && !arrival.isComing() ? { index: state.index, words, scene, fires } : null;
  if (!before) arrival.start();
  Object.assign(state, { ...EMPTY_ROOM, index, before, strength: before ? strength : 0, flames, lastTime });
};

export { movedOn };
