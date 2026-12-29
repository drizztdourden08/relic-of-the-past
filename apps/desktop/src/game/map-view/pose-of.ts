/* @layer renderer-lib @kind logic */
import type { MapState } from '@rotp/game-data';
import type { MapPose } from '@app/compounds/HudMap';
import { inGrid } from './in-grid';
import { roomCorner } from './room-corner';
import { CELL_PX, HERO_MIDDLE, ROOMS_PER_ROW, TURNS } from './map-view.constants';
import type { MapFile } from './map-view.type';

const poseOf = ({ linkX, linkY, linkFacing, roomIndex }: MapState, file: MapFile): MapPose => {
  const x = (linkX + HERO_MIDDLE.x) / CELL_PX;
  const y = (linkY + HERO_MIDDLE.y) / CELL_PX;
  const turn = TURNS[linkFacing] ?? 0;
  if (file.kind === 'outdoor') return { x, y, turn };
  const corner = roomCorner(file, roomIndex);
  const own = inGrid(roomIndex & 0xff, ROOMS_PER_ROW);
  return { x: corner.x + x - own.x, y: corner.y + y - own.y, turn };
};

export { poseOf };
