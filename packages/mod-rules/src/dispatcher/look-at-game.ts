/* @layer packages @kind logic */
import { ANCILLAS, HIGH_BYTE, MODULE, OUTDOORS_FROM, PLACE, SPRITES } from './game-places.constants';
import type { SeenGame } from './game-events.type';

const byteAt = (game: Uint8Array, at: number): number => game[at] ?? 0;

const wordAt = (game: Uint8Array, at: number): number => byteAt(game, at) | byteAt(game, at + 1) << HIGH_BYTE;

const placeIn = (game: Uint8Array, before: number): number => {
  const module = byteAt(game, PLACE.module);
  if (byteAt(game, PLACE.submodule) !== 0 || (module !== MODULE.indoors && module !== MODULE.outdoors)) return before;
  return byteAt(game, PLACE.indoors) === 0 ? OUTDOORS_FROM + wordAt(game, PLACE.area) : wordAt(game, PLACE.room);
};

const lookAtGame = (game: Uint8Array, before: SeenGame | null): SeenGame => ({
  place: placeIn(game, before?.place ?? -1),
  sprites: [...game.subarray(PLACE.spriteState, PLACE.spriteState + SPRITES)],
  receipts: [...game.subarray(PLACE.ancilla, PLACE.ancilla + ANCILLAS)],
});

export { lookAtGame };
