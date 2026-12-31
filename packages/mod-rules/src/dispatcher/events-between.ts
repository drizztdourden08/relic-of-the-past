/* @layer packages @kind logic */
import { DYING, ITEM_RECEIPT, PLACE, THINGS_THAT_BREAK } from './game-places.constants';
import type { GameEvent, SeenGame } from './game-events.type';
import { itemReceived } from './item-received';

const eventsBetween = (before: SeenGame, now: SeenGame, game: Uint8Array): GameEvent[] => {
  const room: GameEvent[] = before.place === now.place || before.place < 0 ? [] : [{ hook: 'room', value: now.place, about: before.place }];
  const items = now.receipts.flatMap((type, slot): GameEvent[] =>
    (type === ITEM_RECEIPT && before.receipts[slot] !== ITEM_RECEIPT ? [{ hook: 'item', value: itemReceived(game, slot), about: slot }] : []));
  const killed = now.sprites.flatMap((state, slot): GameEvent[] => {
    const type = game[PLACE.spriteType + slot] ?? 0;
    return DYING.has(state) && !DYING.has(before.sprites[slot] ?? 0) && !THINGS_THAT_BREAK.has(type) ? [{ hook: 'killed', value: type, about: slot }] : [];
  });
  return [...room, ...items, ...killed];
};

export { eventsBetween };
