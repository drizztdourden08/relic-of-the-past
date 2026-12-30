/* @layer electron-main @kind constants */
const HOME_PATH = '/archipelia/home';

const HEAD_END = '\r\n\r\n';

const STATUS_LINE = /^HTTP\/1\.1 (\d{3})/;

const ANSWER_TIMEOUT_MS = 10_000;

const ANSWER_MAX_BYTES = 32_768;

const BROKEN_CODE = 1006;

const KEY_BYTES = 16;

export { ANSWER_MAX_BYTES, ANSWER_TIMEOUT_MS, BROKEN_CODE, HEAD_END, HOME_PATH, KEY_BYTES, STATUS_LINE };
