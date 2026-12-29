/* @layer renderer-lib @kind logic */
import type { MapState } from '@rotp/game-data';
import type { MapPose } from '@app/compounds/HudMap';
import { ROOMS_PER_ROW, inGrid, roomCorner } from './room-corner';
import type { MapFile } from './map-view.type';

const CELL_PX = 8;

const HERO_MIDDLE = { x: 8, y: 16 };

const TURNS: readonly number[] = [0, 180, 270, 90];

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
