/* @layer shared-game @kind types */
import type { PickField, RangeField, TicksField, ValuesOfFields } from '../setting-pattern';

interface FlyingCommon extends Record<string, PickField | RangeField | TicksField> {
  level: PickField;
  light: TicksField;
  dark: TicksField;
  offered: PickField;
  some: RangeField;
  been: PickField;
  crossing: PickField;
  pearl: PickField;
}

type FlyingFields = Record<never, never>;

type FlyingSetting = ValuesOfFields<FlyingCommon>;

type FlyingWorld = 'light' | 'dark';

interface FlyingPlaces {
  landings: readonly number[];
  onlyBeen: boolean;
}

interface Flying {
  bothWorlds: boolean;
  crossesOnceBeen: boolean;
  needsPearl: boolean;
  rabbitCalls: boolean;
  light: FlyingPlaces;
  dark: FlyingPlaces;
}

export type { Flying, FlyingCommon, FlyingFields, FlyingPlaces, FlyingSetting, FlyingWorld };
