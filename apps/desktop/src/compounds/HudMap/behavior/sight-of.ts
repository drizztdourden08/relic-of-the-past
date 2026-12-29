/* @layer renderer-hud @kind logic */
import { FLOOR_MARGIN, ROOM_CELLS, SCREEN_CELLS } from '../HudMap.constants';
import type { HudMapProps, HudMapView, MapPose, MapSight } from '../HudMap.type';

type SightArgs = Pick<HudMapProps, 'view' | 'follows' | 'reach' | 'width' | 'height'>;

const roomMiddle = (pieces: HudMapView['pieces'], pose: MapPose): { x: number; y: number } => {
  const at = pieces.find(({ x, y }) => pose.x >= x && pose.x < x + SCREEN_CELLS && pose.y >= y && pose.y < y + SCREEN_CELLS);
  return at ? { x: at.x + SCREEN_CELLS / 2, y: at.y + SCREEN_CELLS / 2 } : pose;
};

const aroundHero = ({ view, reach, width, height }: SightArgs, pose: MapPose): MapSight => {
  const side = Math.min(width, height);
  const middle = reach > 0 ? pose : roomMiddle(view.pieces, pose);
  return { x: middle.x, y: middle.y, scale: side / (reach > 0 ? reach : ROOM_CELLS), turn: view.turns ? -pose.turn : 0 };
};

const wholeFloor = ({ view, width, height }: SightArgs): MapSight | null => {
  const { box, camera } = view;
  if (!box || box.w <= 0 || box.h <= 0) return null;
  const fit = Math.min(width / box.w, height / box.h) * FLOOR_MARGIN;
  if (camera) return { x: camera.x, y: camera.y, scale: fit * camera.zoom, turn: 0 };
  return { x: box.x + box.w / 2, y: box.y + box.h / 2, scale: fit, turn: 0 };
};

const sightOf = (args: SightArgs, pose: MapPose | null): MapSight | null => {
  if (!args.follows) return wholeFloor(args);
  return pose ? aroundHero(args, pose) : null;
};

export { sightOf };
