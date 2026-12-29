/* @layer shared-game @kind types */
import type { ItemId } from '@rotp/game-data';
import type { NumberField, PickField, SwitchField, TicksField } from '../setting-pattern';

type StartFields = Record<never, never>;

type StartCommon = {
  mode: PickField; uncle: PickField; items: TicksField; more: NumberField; rupees: NumberField; extra: SwitchField;
};

interface StartGear {
  items: readonly ItemId[];
  rupees: number;
  extra: boolean;
  from: 'file' | 'server';
}

export type { StartCommon, StartFields, StartGear };
