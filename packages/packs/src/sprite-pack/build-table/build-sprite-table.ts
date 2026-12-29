/* @layer shared-storage @kind logic */
import type { SpriteTable } from '@rotp/game-core';
import { checkSpritePack } from '../check/check-sprite-pack';
import type { CheckedSprite, SpriteRefusal } from '../check/sprite-check.type';
import type { BuiltSpriteTable, SpriteTableInput } from './build-table.type';
import { castsOfTarget } from './casts-of-target';
import { iconsOfItems } from './items/icons-of-items';
import { itemArtOf } from './items/item-art-of';
import { placeOfScreen } from './place-of-screen';
import { rowsOfSprite } from './rows-of-sprite';
import { shownCells } from './shown-cells';

const buildSpriteTable = async (input: SpriteTableInput): Promise<BuiltSpriteTable> => {
  const { packs, targets, gamePalettes, gameCells, placeOf = placeOfScreen, draft } = input;
  const winners = new Map<string, CheckedSprite>();
  const refusals: SpriteRefusal[] = [];
  for (const { packId, content } of packs) {
    const check = await checkSpritePack({ packId, content, targets, gamePalettes, draft });
    refusals.push(...check.refusals);
    for (const sprite of check.sprites) if (!winners.has(sprite.target.id)) winners.set(sprite.target.id, sprite);
  }

  const table: SpriteTable = { casts: [], cells: [], streamed: [], palettes: [], icons: [] };
  [...winners.values()].forEach((sprite, target) => {
    const rows = rowsOfSprite(sprite, { shown: shownCells(sprite, gameCells), gameCells, target });
    table.casts.push(...castsOfTarget(sprite.target, target, placeOf));
    table.cells.push(...rows.cells);
    table.streamed.push(...rows.streamed);
    table.palettes.push(...rows.palettes);
  });
  const items = [...winners.values()].flatMap((sprite) => itemArtOf(sprite, { gameCells, gamePalettes }));
  table.icons.push(...iconsOfItems(items));
  const used = [...winners.values()].map(({ target, packId, credit }) => ({ target: target.id, packId, credit }));
  return { table, used, items, refusals };
};

export { buildSpriteTable };
