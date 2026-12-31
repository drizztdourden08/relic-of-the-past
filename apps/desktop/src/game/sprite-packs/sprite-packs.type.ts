/* @layer bridge-wasm @kind types */
import type { ExtractedTarget } from '@rotp/asset-extraction';
import type { PersonCells, SpriteTable } from '@rotp/game-core';
import type { RoomPatchRecord } from '@rotp/game-data';
import type { ItemArt, OrderedSpritePack, SpriteRefusal, TableSprite } from '@rotp/packs';

type TargetArtMap = ReadonlyMap<string, ExtractedTarget>;

type GameSpritesInput = { packs: readonly OrderedSpritePack[]; art: TargetArtMap; draft?: boolean };

type BuiltGameSprites = {
  table: SpriteTable;
  patches: RoomPatchRecord[];
  used: TableSprite[];
  items: ItemArt[];
  refusals: SpriteRefusal[];
};

type GameSprites = Pick<BuiltGameSprites, 'table' | 'patches' | 'items'> & { key: string };

type ModSprites = { people: readonly PersonCells[]; items: readonly PersonCells[]; key: string };

type SpritePackChoice = { romFile: string; packIds: readonly string[] };

export type { BuiltGameSprites, GameSprites, GameSpritesInput, ModSprites, SpritePackChoice, TargetArtMap };
