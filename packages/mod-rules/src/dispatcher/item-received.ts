/* @layer packages @kind logic */
import { BORROWED_RECEIPT, MARKED_FROM, PLACE } from './game-places.constants';

const itemReceived = (game: Uint8Array, slot: number): number => {
  const item = game[PLACE.ancillaItem + slot] ?? 0, mark = game[PLACE.ancillaMark + slot] ?? 0;
  return item === BORROWED_RECEIPT && mark >= MARKED_FROM ? MARKED_FROM + mark : item;
};

export { itemReceived };
