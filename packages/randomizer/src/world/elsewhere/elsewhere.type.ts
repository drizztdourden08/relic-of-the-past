/* @layer shared-game @kind types */
import type { DungeonId } from '@rotp/game-data';
import type { DungeonItemFamily } from '../dungeon-items/dungeon-item.type';
import type { NumberField, ValuesOfFields } from '../setting-pattern';

type ElsewhereFields = { share: NumberField };

type ElsewhereSetting = ValuesOfFields<ElsewhereFields>;

type ElsewhereDungeons = Readonly<Partial<Record<DungeonItemFamily, ReadonlySet<DungeonId>>>>;

export type { ElsewhereDungeons, ElsewhereFields, ElsewhereSetting };
