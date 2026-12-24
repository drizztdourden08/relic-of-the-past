/* @layer shared-storage @kind constants */
import type { SetStructure } from '../../messages';

/** What every released app reads. */
const BASE_SET_FORMAT = 3;

/** A set with content the apps before it cannot read: names, menu forms of a name, or letters drawn since. */
const SET_FORMAT = 4;

const DEFAULT_STRUCTURE: SetStructure = 'continuous';

const SET_STRUCTURES: SetStructure[] = ['continuous', 'block', 'off'];

export { BASE_SET_FORMAT, DEFAULT_STRUCTURE, SET_FORMAT, SET_STRUCTURES };
