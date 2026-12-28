/* @layer renderer-hud @kind logic */
import { buildItemCells } from '@rotp/game-data';
import { heldCells } from './held-cells';
import type { MenuGame } from './menu-data.type';

const ownedItemIds = (game: Pick<MenuGame, 'inventory' | 'mushroomHeld'>): string[] => (
  heldCells(buildItemCells(game.inventory.items, game.inventory.bottles, game.inventory.shared), game)
    .filter(({ owned }) => owned).map(({ id }) => id)
);

export { ownedItemIds };
