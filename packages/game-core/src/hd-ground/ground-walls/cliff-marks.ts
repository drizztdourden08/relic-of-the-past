/* @layer bridge-wasm @kind logic */
import { pictureMark, ROLE, SURFACE_BYTES } from '../ground-surfaces';
import { CLIFF_TILES, LIT_INKS, ROCK_INKS, WALL } from './ground-walls.constants';

const isRock = (ink: number): boolean => ink >= ROCK_INKS.first && ink < ROCK_INKS.last;

const roleOf = (wall: number, ink: number): number => {
  if (wall === WALL.rung) return ROLE.rung;
  if (!isRock(ink) && !LIT_INKS.has(ink)) return ROLE.none;
  if (wall === WALL.still) return ROLE.rockStill;
  if (wall === WALL.plain) return ROLE.rock;
  return LIT_INKS.has(ink) ? ROLE.roundLit : ROLE.round;
};

const cliffMarks = (inks: Uint8Array): Uint8Array | null => {
  const wall = inks.some(isRock) ? CLIFF_TILES.get(pictureMark(inks)) ?? WALL.none : WALL.none;
  if (wall === WALL.none) return null;
  const marks = new Uint8Array(inks.length * SURFACE_BYTES);
  for (const [at, ink] of inks.entries()) marks[at * SURFACE_BYTES] = roleOf(wall, ink);
  return marks;
};

export { cliffMarks };
