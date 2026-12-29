/* @layer shared-game @kind types */
import type { NumberField, PickField, RangeField, SharesField, SwitchField, TicksField, ValuesOfFields } from '../../setting-pattern';

type PriceFields = {
  price: PickField;
  asks: TicksField;
  rupees: RangeField;
  bombs: RangeField;
  arrows: RangeField;
  hearts: RangeField;
  bottles: TicksField;
  rounds: NumberField;
};

type ListFields = {
  way: PickField;
  items: NumberField;
  percent: NumberField;
  at: RangeField;
  latest: NumberField;
  contents: SharesField;
};

type ChestFields = ListFields & { chests: NumberField } & PriceFields;

type DiggingFields = ListFields & { seconds: NumberField } & PriceFields;

type PayFields = { pay1: NumberField; pay2: NumberField; pay3: NumberField; pay4: NumberField; pay5: NumberField };

type ArcheryFields = {
  way: PickField;
  goals: TicksField;
  shots: NumberField;
  good: NumberField;
  bad: NumberField;
  speed: NumberField;
} & PayFields & PriceFields;

type MazeFields = {
  way: PickField;
  length: PickField;
  loops: NumberField;
  bushes: NumberField;
  finds: SwitchField;
  clock: PickField;
  extra: NumberField;
  item: PickField;
  again: SwitchField;
};

type PriceValues = ValuesOfFields<PriceFields>;
type ListValues = ValuesOfFields<ListFields>;
type ChestSetting = ValuesOfFields<ChestFields>;
type DiggingSetting = ValuesOfFields<DiggingFields>;
type ArcherySetting = ValuesOfFields<ArcheryFields>;
type MazeRaceSetting = ValuesOfFields<MazeFields>;

export type {
  ArcheryFields, ArcherySetting, ChestFields, ChestSetting, DiggingFields, DiggingSetting, ListFields, ListValues, MazeFields,
  MazeRaceSetting, PayFields, PriceFields, PriceValues,
};
