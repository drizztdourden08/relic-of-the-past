/* @layer shared-game @kind types */
import type { SwitchField, TicksField } from '../setting-pattern';
import type { RegionGraphRow } from '../region.type';

type TrickGroupId = 'small' | 'overworld';

interface TrickLogicGroup {
  id: TrickGroupId;
  tricks: readonly string[];
}

interface TrickPassage extends RegionGraphRow {
  trick: string;
}

type TrickFields = Record<never, never>;

type TrickCommon = Readonly<Record<TrickGroupId, SwitchField>> & Readonly<Record<`${TrickGroupId}-which`, TicksField>>;

export type { TrickCommon, TrickFields, TrickGroupId, TrickLogicGroup, TrickPassage };
