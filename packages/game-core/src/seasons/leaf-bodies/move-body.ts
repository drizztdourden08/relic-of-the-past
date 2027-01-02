/* @layer bridge-wasm @kind logic */
import { GROUND } from '../leaf-land';
import type { LeafLand } from '../leaf-land';
import { AFLOAT, BOUNCE, FACE_SLIDE, WALL_STEP } from './leaf-bodies.constants';
import type { LeafBody } from './leaf-bodies.type';

const cellOf = ({ width, height }: LeafLand, x: number, y: number): number => (x < 0 || y < 0 || x >= width || y >= height ? -1 : Math.floor(y) * width + Math.floor(x));

const passWalls = (body: LeafBody, land: LeafLand, high: number): void => {
  const isWall = (x: number, y: number): boolean => {
    const cell = cellOf(land, x, y);
    return cell < 0 ? !land.isJoined : (land.solid[cell] ?? 0) > high + 1;
  };
  const x = body.x + body.across, y = body.y + body.down;
  if (isWall(body.x, body.y)) {
    body.x = x;
    body.y = y + WALL_STEP;
    return;
  }
  const isBlockedAcross = isWall(x, body.y);
  if (isBlockedAcross) body.across *= BOUNCE.wall;
  else body.x = x;
  if (isWall(body.x, y)) body.down *= BOUNCE.wall;
  else body.y = y;
};

const stayAfloat = (body: LeafBody, land: LeafLand): void => {
  const isWater = (x: number, y: number): boolean => land.ground[cellOf(land, x, y)] === GROUND.water;
  if (!isWater(body.x, body.y)) return;
  if (!isWater(body.x + body.across, body.y)) body.across *= AFLOAT.shore;
  if (!isWater(body.x, body.y + body.down)) body.down *= AFLOAT.shore;
};

const keptIn = (at: number, size: number, isJoined: boolean): number => (isJoined ? ((at % size) + size) % size : Math.min(size - 1, Math.max(0, at)));

const moveBody = (body: LeafBody, land: LeafLand): number => {
  const high = body.z + body.up;
  if (high <= 0 && body.z <= 0) stayAfloat(body, land);
  passWalls(body, land, high);
  body.x = keptIn(body.x, land.width, land.isJoined);
  body.y = keptIn(body.y, land.height, land.isJoined);
  body.z = Math.max(0, high);
  if (high <= 0) body.up = body.up < BOUNCE.from ? body.up * BOUNCE.floor : 0;
  const cell = cellOf(land, body.x, body.y), ground = land.ground[cell] ?? 0;
  if (ground === GROUND.face && body.z <= 0) {
    body.across += (land.slope[cell * 2] ?? 0) * FACE_SLIDE.across;
    body.down += FACE_SLIDE.base + (land.slope[cell * 2 + 1] ?? 0) * FACE_SLIDE.down;
  }
  return ground;
};

export { moveBody };
