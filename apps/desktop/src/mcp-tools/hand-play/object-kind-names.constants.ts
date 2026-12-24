/* @layer renderer-app @kind constants */
import {
  HAMMER_PEG, INDOOR_KINDS, OUTDOOR_KINDS, PUSH_BLOCK, STATE_KINDS, TORCH,
} from './object-kinds.constants';

const OBJECT_KIND_NAMES: readonly string[] = [...new Set([
  ...Object.values(OUTDOOR_KINDS), ...Object.values(STATE_KINDS), ...Object.values(INDOOR_KINDS), HAMMER_PEG, PUSH_BLOCK, TORCH,
].map(({ kind }) => kind))];

export { OBJECT_KIND_NAMES };
