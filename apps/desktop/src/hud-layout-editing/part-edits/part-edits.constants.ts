/* @layer renderer-components @kind constants */
const INPUT_MARK = '@';
const PART_NAME_STEM = 'part';
const INPUT_NAME_STEM = 'input';
const RESERVED_ID_SIGNS = /[.#/]/g;
const MENU_KEY = 'menu.';
const PLACEMENT_FIELDS: ReadonlySet<string> = new Set([
  'id', 'margin', 'place', 'order', 'alignSelf', 'justifySelf', 'visible',
]);

export { INPUT_MARK, INPUT_NAME_STEM, MENU_KEY, PART_NAME_STEM, PLACEMENT_FIELDS, RESERVED_ID_SIGNS };
