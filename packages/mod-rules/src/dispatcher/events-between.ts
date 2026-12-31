/* @layer packages @kind logic */
import { DYING, ITEM_RECEIPT, PLACE } from './game-places.constants';
import type { GameEvent, SeenGame } from './game-events.type';
import { itemReceived } from './item-received';

const eventsBetween = (before: SeenGame, now: SeenGame, game: Uint8Array): GameEvent[] => {
  const room: GameEvent[] = before.place === now.place || before.place < 0 ? [] : [{ hook: 'room', value: now.place, about: before.place }];
  const items = now.receipts.flatMap((type, slot): GameEvent[] =>
    (type === ITEM_RECEIPT && before.receipts[slot] !== ITEM_RECEIPT ? [{ hook: 'item', value: itemReceived(game, slot), about: slot }] : []));
  const killed = now.sprites.flatMap((state, slot): GameEvent[] =>
    (DYING.has(state) && !DYING.has(before.sprites[slot] ?? 0) ? [{ hook: 'killed', value: game[PLACE.spriteType + slot] ?? 0, about: slot }] : []));
  return [...room, ...items, ...killed];
};

export { eventsBetween };
