/* @layer shared-game @kind types */
import type { SwitchField, TicksField } from '../setting-pattern';

type FluteFields = Record<never, never>;

type FluteCommon = { spot: SwitchField; parts: TicksField };

export type { FluteCommon, FluteFields };
