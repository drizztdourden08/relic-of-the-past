/* @layer renderer-lib @kind logic */
import { defaultAssignments } from '../../scheme/default-assignments';
import type { SlotAssignment, SlotIndex } from '@rotp/game-data';
import { schemeRuntime } from './scheme-runtime-state';

const schemeDefaultAssignments = (item: number): Record<SlotIndex, SlotAssignment> => {
  const { bindings, mappings } = schemeRuntime;
  return bindings ? defaultAssignments({ bindings, mappings, item }) : {};
};

export { schemeDefaultAssignments };
