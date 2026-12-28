/* @layer shared-run @kind constants */
const CODE_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

const CODE_HEX_DIGITS = 15;

const CODE_LENGTH = 12;

const CODE_GROUP = 4;

const RUN_FILE_KIND = 'rotp-run';
const RUN_FILE_EXTENSION = 'json';
const CODE_LOOKALIKES: Readonly<Record<string, string>> = { O: '0', I: '1', L: '1' };

export { CODE_ALPHABET, CODE_GROUP, CODE_HEX_DIGITS, CODE_LENGTH, CODE_LOOKALIKES, RUN_FILE_EXTENSION, RUN_FILE_KIND };
