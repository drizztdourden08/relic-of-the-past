/* @layer shared-game @kind types */
import type { NumberField, PickField, RangeField, TicksField, ValuesOfFields } from '../../setting-pattern';

type GrovePriceFields = { price: PickField; rupees: RangeField };

type GroveBallFields = {
  way: PickField;
  opens: PickField;
  lose: NumberField;
  speed: NumberField;
  faster: NumberField;
  after: PickField;
} & GrovePriceFields;

type GrovePotFields = {
  way: PickField;
  opens: PickField;
  pots: RangeField;
  moves: RangeField;
  tricks: TicksField;
  pays: PickField;
} & GrovePriceFields;

type GroveBallValues = ValuesOfFields<GroveBallFields>;
type GrovePotValues = ValuesOfFields<GrovePotFields>;

export type { GroveBallFields, GroveBallValues, GrovePotFields, GrovePotValues, GrovePriceFields };
