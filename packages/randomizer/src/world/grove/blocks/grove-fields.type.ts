/* @layer shared-game @kind types */
import type { ListFields, PriceFields } from '../../minigames/blocks/block-fields.type';
import type { NumberField, PickField, RangeField, TicksField, ValuesOfFields } from '../../setting-pattern';

type GrovePrizeFields = { wins: PickField; every: NumberField } & Omit<ListFields, 'way'>;

type GroveSharedFields = { way: PickField; opens: PickField } & GrovePrizeFields & PriceFields;

type GroveBallFields = { lose: NumberField; speed: NumberField; faster: NumberField; after: PickField };

type GrovePotFields = { pots: RangeField; moves: RangeField; tricks: TicksField; pays: PickField };

type GroveBallValues = ValuesOfFields<GroveSharedFields & GroveBallFields>;
type GrovePotValues = ValuesOfFields<GroveSharedFields & GrovePotFields>;
type GrovePlaceValues = ValuesOfFields<GroveSharedFields>;

export type { GroveBallFields, GroveBallValues, GrovePlaceValues, GrovePotFields, GrovePotValues, GrovePrizeFields, GroveSharedFields };
