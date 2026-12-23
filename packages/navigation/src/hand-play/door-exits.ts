/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import type { SimDoor } from '../simulation/types/interactable.type';
import { doorExit } from './door-exit';
import { doorOf } from './door-of';
import { DOOR_RING } from './hand-play.constants';
import type { HandExit } from './hand-play.type';
import { isLockedDoor } from './is-locked-door';
import type { ExitPass } from './to-hand-exit.type';

const isBeside = ({ tile }: ScreenCrossing, { tiles }: SimDoor): boolean =>
  tiles.some(({ row, col }) => Math.abs(row - tile.row) <= DOOR_RING && Math.abs(col - tile.col) <= DOOR_RING);

const isListed = (door: SimDoor, crossings: readonly ScreenCrossing[]): boolean =>
  crossings.some((crossing) => doorOf(crossing, [door]) !== undefined
    || (!isLockedDoor(door) && isBeside(crossing, door)));

const doorExits = (crossings: readonly ScreenCrossing[], pass: ExitPass): HandExit[] =>
  pass.doors.filter((door) => !isListed(door, crossings)).map((door) => doorExit(door, pass));

export { doorExits };
