/* @layer shared-storage @kind types */
import type { SpriteTable, SpriteTablePlace } from '@rotp/game-core';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { SpriteCredit } from '@rotp/hub-contracts';
import type { GamePalettes, SpriteRefusal } from '../check/sprite-check.type';
import type { SpritePackContent } from '../sprite-pack.type';

type OrderedSpritePack = { packId: string; content: SpritePackContent };

type PlaceOfScreen = (screen: string) => SpriteTablePlace | null;

type SpriteTableInput = {
  packs: readonly OrderedSpritePack[];
  targets: readonly SpriteTargetRecord[];
  gamePalettes: GamePalettes;
  placeOf?: PlaceOfScreen;
  draft?: boolean;
};

type TableSprite = { target: string; packId: string; credit: SpriteCredit };

type BuiltSpriteTable = { table: SpriteTable; used: TableSprite[]; refusals: SpriteRefusal[] };

export type { BuiltSpriteTable, OrderedSpritePack, PlaceOfScreen, SpriteTableInput, TableSprite };
