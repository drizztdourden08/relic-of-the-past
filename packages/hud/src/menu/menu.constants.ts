/* @layer shared-hud @kind constants */
import { FILES_ENTRY_NUMBERS } from '../data/variables/files-variables-table.constants';
import { MAP_ENTRY_NUMBERS } from '../data/variables/map-page-variables-table.constants';
import type { HudMenuPress, HudWords } from '../types/hud-interact';
import type { HudMenuScope } from './menu-data.type';

const ENTRY_NUMBERS: HudMenuScope['numbers'] = {
  index: 0, count: 0, owned: 0, worn: 0, picked: 0, amount: 0, tier: 0, tiers: 0, slot: 0, side: 0, focused: 0, active: 0,
  has_amount: 0, has_pair: 0, magic: 0, magic_drain: 0, action: 0, versions: 0, can_swap: 0,
  acquired: 0, name_order: 0, group_order: 0, custom_order: 0,
  ...MAP_ENTRY_NUMBERS,
  ...FILES_ENTRY_NUMBERS,
};

const FOCUS_PREFIX = 'focus';
const PICKED_PREFIX = 'picked';
const ITEM_PREFIX = 'item';

const DIRECTIONS: ReadonlySet<HudMenuPress> = new Set<HudMenuPress>(['up', 'down', 'left', 'right']);

const SLOT_PRESSES: ReadonlySet<HudMenuPress> = new Set<HudMenuPress>([
  'confirm', 'cancel', 'face-top', 'face-left', 'shoulder-left', 'shoulder-right', 'trigger-left', 'trigger-right',
]);

const HELD_WORDS: HudWords = {
  words: {
    en: 'Hold: {held}', de: 'Halten: {held}', es: 'Mantener: {held}', fr: 'Maintenir : {held}', it: 'Tieni premuto: {held}',
    ja: '長押し: {held}', nl: 'Vasthouden: {held}', pl: 'Przytrzymaj: {held}', pt: 'Segurar: {held}', sv: 'Håll in: {held}',
  },
};

export { DIRECTIONS, ENTRY_NUMBERS, FOCUS_PREFIX, HELD_WORDS, ITEM_PREFIX, PICKED_PREFIX, SLOT_PRESSES };
