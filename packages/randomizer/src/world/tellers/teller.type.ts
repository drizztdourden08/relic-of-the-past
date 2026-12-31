/* @layer shared-game @kind types */
import type { ItemId } from '@rotp/game-data';
import type { ItemKey } from '../item-ids';
import type { NumberField, PickField, RangeField, SwitchField, TicksField, ValuesOfFields } from '../setting-pattern';
import type { SettingRange } from '../setting-pattern/setting-field.type';
import type { ShopBottleContent } from '../shops/shop-price.type';

type TellerHelp = 'reading' | 'hint' | 'clear' | 'way';

type TellerPay = 'rupees' | 'bombs' | 'arrows' | 'hearts' | 'bottle' | 'item';

type TellerChoice = 'next' | 'nearest' | 'by-seed';

type TellerStay = 'taken' | 'minutes';

type TellerFields = {
  sells: TicksField;
  hint: RangeField;
  clear: RangeField;
  minorWay: RangeField;
  majorWay: RangeField;
  rises: SwitchField;
  pays: TicksField;
  shows: TicksField;
  hints: NumberField;
  clears: NumberField;
  ways: NumberField;
  heals: SwitchField;
};

type TellerCommon = {
  choice: PickField;
  tells: PickField;
  major: PickField;
  majorItems: TicksField;
  stays: PickField;
};

type TellerSetting = ValuesOfFields<TellerFields>;

interface TellerPrice {
  pay: TellerPay;
  first: number;
  step: number;
  last: number;
  bottle?: ShopBottleContent;
  item?: ItemId;
}

interface TellerAsk {
  pay: TellerPay;
  range: SettingRange;
  shows: readonly ItemId[];
  bottles: readonly ShopBottleContent[];
}

interface TellerRefusals {
  pays: ReadonlySet<TellerPay>;
  bottles: ReadonlySet<ShopBottleContent>;
}

interface TellerOffer {
  help: TellerHelp;
  minor: TellerPrice;
  major: TellerPrice;
  stock: number | null;
}

interface Teller {
  id: string;
  area: number;
  offers: readonly TellerOffer[];
  heals: boolean;
}

interface SeedTellers {
  tellers: readonly Teller[];
  choice: TellerChoice;
  tellsMinor: boolean;
  majorItems?: readonly ItemKey[];
  stays: TellerStay;
}

export type {
  SeedTellers, Teller, TellerAsk, TellerChoice, TellerCommon, TellerFields, TellerHelp, TellerOffer, TellerPay, TellerPrice,
  TellerRefusals, TellerSetting, TellerStay,
};
