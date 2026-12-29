/* @layer renderer-lib @kind logic */
import { CELL_PX, NEAR_ROOM_PX, ROOM_PX } from './map-view.constants';

const cellsInRoom = (world: number, roomStart: number): number => {
  const inside = world - roomStart;
  const isNear = inside > -NEAR_ROOM_PX && inside < ROOM_PX + NEAR_ROOM_PX;
  return (isNear ? inside : world % ROOM_PX) / CELL_PX;
};

export { cellsInRoom };
