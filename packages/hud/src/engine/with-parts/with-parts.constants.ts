/* @layer shared-hud @kind constants */
const WHOLE_INPUT = /^@([A-Za-z][A-Za-z0-9]*)$/;
const ANY_INPUT = /@([A-Za-z][A-Za-z0-9]*)/g;

const INNER_ID_MARK = '.';
const ENTRY_MARK = '#';

const OUTER_MARK = '\uE000';
const OUTER_RUN = /\uE000+/g;

const MAX_PART_DEPTH = 8;
const MAX_PART_USES = 2000;
const MAX_FILLED_LENGTH = 2000;

export {
  ANY_INPUT, ENTRY_MARK, INNER_ID_MARK, MAX_FILLED_LENGTH, MAX_PART_DEPTH, MAX_PART_USES, OUTER_MARK, OUTER_RUN,
  WHOLE_INPUT,
};
