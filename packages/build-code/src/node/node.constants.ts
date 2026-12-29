/* @layer packages @kind constants */
const INSTALLER_NOTES: readonly string[] = ['app-update.yml', 'package-type'];

const READ_BYTES = 1024 * 1024;

const MAX_RANGES = 64;

const MAX_CHALLENGE_BYTES = 64 * 1024 * 1024;

const NONCE = /^[0-9A-Za-z_-]{16,128}$/;

export { INSTALLER_NOTES, MAX_CHALLENGE_BYTES, MAX_RANGES, NONCE, READ_BYTES };
