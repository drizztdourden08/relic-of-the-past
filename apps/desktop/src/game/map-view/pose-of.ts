/* @layer renderer-lib @kind logic */
import type { MapState } from '@rotp/game-data';
import type { MapPose } from '@app/compounds/HudMap';
import { cellsInRoom } from './cells-in-room';
import { roomCorner } from './room-corner';
import { CELL_PX, HERO_MIDDLE, ROOMS_PER_ROW, ROOM_PX, TURNS } from './map-view.constants';
import type { MapFile } from './map-view.type';

const poseOf = ({ linkX, linkY, linkFacing, roomIndex }: MapState, file: MapFile): MapPose => {
  const [x, y] = [linkX + HERO_MIDDLE.x, linkY + HERO_MIDDLE.y];
  const turn = TURNS[linkFacing] ?? 0;
  if (file.kind === 'outdoor') return { x: x / CELL_PX, y: y / CELL_PX, turn };
  const corner = roomCorner(file, roomIndex);
  return {
    x: corner.x + cellsInRoom(x, (roomIndex % ROOMS_PER_ROW) * ROOM_PX),
    y: corner.y + cellsInRoom(y, Math.floor(roomIndex / ROOMS_PER_ROW) * ROOM_PX), turn,
  };
};

export { poseOf };
