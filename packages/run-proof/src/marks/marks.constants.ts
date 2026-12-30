/* @layer shared-run @kind constants */
const MARK_SIGN = 'proof1';

const MARK_HASH_LENGTH = 40;

const MARK_TEXT = /^proof1 (\d{1,3}) (\d{1,9}) ([0-9a-f]{40})$/;

export { MARK_HASH_LENGTH, MARK_SIGN, MARK_TEXT };
