/* @layer shared-storage @kind constants */
import type { SetStructure } from '../../messages';

const BASE_SET_FORMAT = 3;

const SET_FORMAT = 4;

const DEFAULT_STRUCTURE: SetStructure = 'continuous';

const SET_STRUCTURES: SetStructure[] = ['continuous', 'block', 'off'];

export { BASE_SET_FORMAT, DEFAULT_STRUCTURE, SET_FORMAT, SET_STRUCTURES };
