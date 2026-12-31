/* @layer packages @kind constants */
const MOST_ITEMS = 32;
const ITEM_FILE_BYTES = 4 * 1024;
const ITEM_PIXELS = 16;
const FIRST_ITEM_NUMBER = 0x80;
const QUARTERS = [[0, 0], [8, 0], [0, 8], [8, 8]] as const;

export { FIRST_ITEM_NUMBER, ITEM_FILE_BYTES, ITEM_PIXELS, MOST_ITEMS, QUARTERS };
