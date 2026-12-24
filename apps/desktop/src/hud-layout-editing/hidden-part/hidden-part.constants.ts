/* @layer renderer-components @kind constants */
const ALWAYS = '1';
const LIST_HAS_ENTRIES = '0';

const NUMBER_IN_EXPR = /(?<![\w.])\d+(?:\.\d+)?/g;

const MAX_VALUES_CHANGED = 3;
const MAX_VALUES_TRIED = 4000;
const MAX_STAGES_TRIED = 4;

export { ALWAYS, LIST_HAS_ENTRIES, MAX_STAGES_TRIED, MAX_VALUES_CHANGED, MAX_VALUES_TRIED, NUMBER_IN_EXPR };
