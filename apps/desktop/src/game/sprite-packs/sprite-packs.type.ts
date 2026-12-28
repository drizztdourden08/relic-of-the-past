/* @layer bridge-wasm @kind types */
import type { ExtractedTarget } from '@rotp/asset-extraction';
import type { SpriteTable } from '@rotp/game-core';
import type { RoomPatchRecord } from '@rotp/game-data';
import type { OrderedSpritePack, SpriteRefusal, TableSprite } from '@rotp/packs';

type TargetArtMap = ReadonlyMap<string, ExtractedTarget>;

type GameSpritesInput = { packs: readonly OrderedSpritePack[]; art: TargetArtMap; draft?: boolean };

type BuiltGameSprites = {
  table: SpriteTable;
  patches: RoomPatchRecord[];
  used: TableSprite[];
  refusals: SpriteRefusal[];
};

type GameSprites = Pick<BuiltGameSprites, 'table' | 'patches'> & { key: string };

type SpritePackChoice = { romFile: string; packIds: readonly string[] };

export type { BuiltGameSprites, GameSprites, GameSpritesInput, SpritePackChoice, TargetArtMap };
