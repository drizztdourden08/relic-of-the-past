/* @layer shared-game @kind constants */
const FOUR_SWORD_GREEN_ID = 0x83;
const FOUR_SWORD_RED_ID = 0x84;
const FOUR_SWORD_BLUE_ID = 0x85;
const FOUR_SWORD_PURPLE_ID = 0x86;

const FOUR_SWORD_VIRT_FIRST = FOUR_SWORD_GREEN_ID;
const FOUR_SWORD_VIRT_LAST = FOUR_SWORD_PURPLE_ID;

const FOUR_SWORD_RECEIVE_ID_BY_NAME: ReadonlyMap<string, number> = new Map([
  ['Four Sword (Green)', FOUR_SWORD_GREEN_ID],
  ['Four Sword (Red)', FOUR_SWORD_RED_ID],
  ['Four Sword (Blue)', FOUR_SWORD_BLUE_ID],
  ['Four Sword (Purple)', FOUR_SWORD_PURPLE_ID],
]);

const FOUR_SWORD_RECEIVE_ID_BY_ITEM: ReadonlyMap<string, number> = new Map([
  ['item-180', FOUR_SWORD_GREEN_ID],
  ['item-181', FOUR_SWORD_RED_ID],
  ['item-182', FOUR_SWORD_BLUE_ID],
  ['item-183', FOUR_SWORD_PURPLE_ID],
]);

export {
  FOUR_SWORD_RECEIVE_ID_BY_ITEM,
  FOUR_SWORD_RECEIVE_ID_BY_NAME,
  FOUR_SWORD_VIRT_FIRST,
  FOUR_SWORD_VIRT_LAST,
};
