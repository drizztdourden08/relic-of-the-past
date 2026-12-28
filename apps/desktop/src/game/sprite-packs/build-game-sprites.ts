/* @layer bridge-wasm @kind logic */
import { buildSpriteTable, gameCellsOf, gamePalettesOf } from '@rotp/packs';
import { patchesOfPacks } from './patches-of-packs';
import type { BuiltGameSprites, GameSpritesInput } from './sprite-packs.type';
import { targetsOfPacks } from './targets-of-packs';

const buildGameSprites = async ({ packs, art, draft }: GameSpritesInput): Promise<BuiltGameSprites> => {
  const built = await buildSpriteTable({
    packs, targets: targetsOfPacks(packs), gamePalettes: gamePalettesOf(art), gameCells: gameCellsOf(art), draft,
  });
  return { ...built, patches: patchesOfPacks(packs) };
};

export { buildGameSprites };
