/* @layer shared-game @kind types */
import type { ItemKey } from '../item-ids';
import type { PickField } from '../setting-pattern';

type StartFields = Record<never, never>;

type StartCommon = { mode: PickField; uncle: PickField };

interface StartGear {
  items: readonly ItemKey[];
  bombs: number;
  arrows: number;
  rupees: number;
  extra: boolean;
  from: 'file' | 'server';
}

export type { StartCommon, StartFields, StartGear };
