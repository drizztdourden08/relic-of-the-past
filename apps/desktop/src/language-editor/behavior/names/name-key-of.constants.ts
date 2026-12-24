/* @layer renderer-components @kind constants */
const MARKS = /\p{M}/gu;
const NOT_KEY = /[^a-z0-9]+/g;
const EDGE_HYPHENS = /^-+|-+$/g;
const KEY_LENGTH = 40;
const FALLBACK_KEY = 'name';

export { EDGE_HYPHENS, FALLBACK_KEY, KEY_LENGTH, MARKS, NOT_KEY };
