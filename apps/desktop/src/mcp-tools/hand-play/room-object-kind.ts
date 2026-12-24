/* @layer renderer-app @kind logic */
import {
  GROUP_MASK, INDOOR_KINDS, LAST_BLOCK_STATE, OBJECT_GROUP, PUSH_BLOCK, SLOT_MASK, STATE_KINDS, STATE_MASK, TORCH,
  TORCH_GROUP,
} from './object-kinds.constants';
import type { ObjectKind } from './screen-objects.type';

const roomObjectKind = (attr: number, states: readonly number[]): ObjectKind | null => {
  const group = attr & GROUP_MASK;
  if (group === TORCH_GROUP) return TORCH;
  if (group !== OBJECT_GROUP) return INDOOR_KINDS[attr] ?? null;
  const state = states[attr & SLOT_MASK];
  if (state === undefined) return null;
  return state <= LAST_BLOCK_STATE ? PUSH_BLOCK : STATE_KINDS[state & STATE_MASK] ?? null;
};

export { roomObjectKind };
