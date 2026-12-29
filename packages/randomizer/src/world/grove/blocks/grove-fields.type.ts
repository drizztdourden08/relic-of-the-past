/* @layer shared-game @kind types */
import type { ListFields, PriceFields } from '../../minigames/blocks/block-fields.type';
import type { NumberField, PickField, RangeField, TicksField, ValuesOfFields } from '../../setting-pattern';

type GroveSharedFields = { way: PickField; opens: PickField };

type GrovePrizeFields = { wins: PickField; every: NumberField } & Omit<ListFields, 'way'>;

type GroveBallFields = GroveSharedFields & {
  lose: NumberField;
  speed: NumberField;
  faster: NumberField;
  after: PickField;
} & GrovePrizeFields & PriceFields;

type GrovePotFields = GroveSharedFields & {
  pots: RangeField;
  moves: RangeField;
  tricks: TicksField;
  pays: PickField;
} & GrovePrizeFields & PriceFields;

type GroveBallValues = ValuesOfFields<GroveBallFields>;
type GrovePotValues = ValuesOfFields<GrovePotFields>;
type GrovePlaceValues = ValuesOfFields<GroveSharedFields & GrovePrizeFields & PriceFields>;

export type { GroveBallFields, GroveBallValues, GrovePlaceValues, GrovePotFields, GrovePotValues, GrovePrizeFields };
