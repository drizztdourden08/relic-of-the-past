/* @layer shared-storage @kind constants */
const NAMES_DIR = 'names';

const MAX_PACK_ID = 64;

const MAX_NAMES_JSON_BYTES = 4 * 1024 * 1024;

const MAX_LICENSE_BYTES = 256 * 1024;

const SUFFIX_ROOM = 16;

const PACK_ID_TRIES = 1000;

export { MAX_LICENSE_BYTES, MAX_NAMES_JSON_BYTES, MAX_PACK_ID, NAMES_DIR, PACK_ID_TRIES, SUFFIX_ROOM };
