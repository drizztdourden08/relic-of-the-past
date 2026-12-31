/* @layer renderer-components @kind constants */
import type { PackForm } from './ModPack.type';

const CHECK_AFTER_MS = 400;
const PICTURE_ENDINGS = ['png', 'jpg', 'webp'];
const CHANGES_ROWS = 4;
const EMPTY_FORM: PackForm = { name: '', version: '', changes: '', pictureName: '' };

export { CHANGES_ROWS, CHECK_AFTER_MS, EMPTY_FORM, PICTURE_ENDINGS };
