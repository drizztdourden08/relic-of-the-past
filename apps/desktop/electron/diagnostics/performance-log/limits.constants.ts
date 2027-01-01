/* @layer electron-main @kind constants */
const FILE_BYTES = 8 * 1024 * 1024;
const LAST_ARCHIVE = 3;
const BATCH_BYTES = 256 * 1024;
const BATCH_RECORDS = 32;
const PROFILE_ID = /^[a-zA-Z0-9_-]+$/;

export { FILE_BYTES, LAST_ARCHIVE, BATCH_BYTES, BATCH_RECORDS, PROFILE_ID };
