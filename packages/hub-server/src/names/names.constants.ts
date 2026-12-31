/* @layer hub-core @kind constants */
const EMAIL_LIKE = /\S\s*[@\uFF20\uFE6B]\s*\S/;

const PLAYER_PREFIX = 'Player';

const PLAYER_DIGITS = 4;

const PLAYER_NAMES = 10 ** PLAYER_DIGITS;

const HASH_CHARS = 8;

const FREE_NAME_TRIES = 5;

export { EMAIL_LIKE, PLAYER_PREFIX, PLAYER_DIGITS, PLAYER_NAMES, HASH_CHARS, FREE_NAME_TRIES };
