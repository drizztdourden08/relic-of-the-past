/* @layer shared-hud @kind constants */
const PAGE_PATH = /^layout\.menu((?:\.pages\[\d+\])+|\.panels\[\d+\])/;
const PAGE_INDEX = /\[(\d+)\]/g;
const DIGITS = /^\d+$/;
const PARTS_FIELD = 'parts';

export { DIGITS, PAGE_INDEX, PAGE_PATH, PARTS_FIELD };
