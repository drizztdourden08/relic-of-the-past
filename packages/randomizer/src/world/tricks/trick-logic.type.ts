/* @layer shared-game @kind types */
import type { RegionGraphRow } from '../region.type';
import type { LOGIC_TRICKS } from './logic-tricks.constants';

type LogicTrickId = (typeof LOGIC_TRICKS)[number];

type TrickGroupId = 'small' | 'overworld' | 'palaces' | 'bunny' | 'japanese';

interface TrickLogicGroup {
  id: TrickGroupId;
  tricks: readonly LogicTrickId[];
}

interface TrickPassage extends RegionGraphRow {
  trick: LogicTrickId;
}

export type { LogicTrickId, TrickLogicGroup, TrickPassage };
