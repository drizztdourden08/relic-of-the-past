/* @layer bridge-wasm @kind logic */
import { borderFitOf } from '@rotp/game-data';
import { TILE_PX } from '../area-tiles';

const meetingParts = (one: number, other: number): readonly (readonly [from: number, to: number])[] =>
  (borderFitOf(one, other)?.meets ?? []).map(([first, last]) => [first * TILE_PX, (last + 1) * TILE_PX] as const);

export { meetingParts };
