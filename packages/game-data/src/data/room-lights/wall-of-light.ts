/* @layer shared-game-data @kind logic */
import { WALL_OF_WAY } from './room-lights.constants';
import type { RoomLightDrawing, RoomLightWay, RoomWall } from './room-lights.type';

const wallOfLight = ({ kind, isSlanted = false }: RoomLightDrawing, faces: RoomLightWay, isMirrored: boolean): RoomWall | null => {
  if (kind !== 'window' && kind !== 'opening') return null;
  if (isSlanted) return isMirrored ? 'back-right' : 'back-left';
  return WALL_OF_WAY[faces];
};

export { wallOfLight };
