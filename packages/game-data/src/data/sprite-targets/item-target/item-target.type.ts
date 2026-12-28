/* @layer shared-game @kind types */
import type { ItemId } from '../../types/ids';
import type { TargetCast } from '../types';

type GearColors = { sword: number; shield: number };

type ItemPictureSpec = {
  row: number;
  narrow?: true;
  receipts: readonly number[];
  files: readonly string[];
  tiles?: readonly number[];
  shopTile?: number;
};

type ItemDropSpec = { size: 8 | 16; narrow?: true; tiles: readonly number[]; row: number; files: readonly string[] };

type ItemTargetSpec = {
  id: string;
  name: string;
  item: ItemId;
  held?: ItemPictureSpec;
  drops?: readonly ItemDropSpec[];
  cast?: readonly TargetCast[];
  gear?: GearColors;
};

export type { GearColors, ItemDropSpec, ItemPictureSpec, ItemTargetSpec };
