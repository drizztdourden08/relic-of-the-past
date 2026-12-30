/* @layer shared-hud @kind constants */
const PART_NAME = /^[a-z0-9-]+$/;
const INPUT_NAME = /^[A-Za-z][A-Za-z0-9]*$/;
const RESERVED_IN_ID = /[.#/]/;
const PATH_TOKEN = /[^.[\]]+/g;

const COMMENT = '$comment';
const INTO_PART = ' > ';
const USE_ONLY: ReadonlySet<string> = new Set(['kind', 'element']);
const ROOT_KEYS = ['screen', 'notices', 'streamer', 'menu', 'quick', 'files'] as const;

export { COMMENT, INPUT_NAME, INTO_PART, PART_NAME, PATH_TOKEN, RESERVED_IN_ID, ROOT_KEYS, USE_ONLY };
