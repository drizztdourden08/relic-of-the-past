/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { FlagFilter, FlagMode, FlagSource } from './FlagsTab.type';

const FLAGS_TAB_ID = 'flags';

const FLAGS_TAB_ORDER = 5;

const FLAG_SOURCES: readonly FlagSource[] = ['rooms', 'overworld', 'ledger'];

const FLAG_MODES: readonly FlagMode[] = ['all', 'set', 'changed'];

/** The start of the field ids of each list; the number after it is the room, the area or the ledger byte. */
const FIELD_PREFIX: Record<FlagSource, string> = { rooms: 'room.', overworld: 'overworld.', ledger: 'hook.event-ledger.' };

const SOURCE_KEY: Record<FlagSource, MessageKey> = {
  rooms: 'save-studio-flags:source.rooms',
  overworld: 'save-studio-flags:source.overworld',
  ledger: 'save-studio-flags:source.ledger',
};

const MODE_KEY: Record<FlagMode, MessageKey> = {
  all: 'save-studio-flags:mode.all',
  set: 'save-studio-flags:mode.set',
  changed: 'save-studio-flags:mode.changed',
};

const RESET_KEY: Record<FlagSource, MessageKey> = {
  rooms: 'save-studio-flags:detail.reset.rooms',
  overworld: 'save-studio-flags:detail.reset.overworld',
  ledger: 'save-studio-flags:detail.reset.ledger',
};

const VALUE_KEY: Record<FlagSource, MessageKey> = {
  rooms: 'save-studio-flags:detail.word',
  overworld: 'save-studio-flags:detail.byte',
  ledger: 'save-studio-flags:detail.byte',
};

const CHANGE_KEY: Record<'reset' | 'fill' | 'on' | 'off', MessageKey> = {
  reset: 'save-studio-flags:change.reset',
  fill: 'save-studio-flags:change.set-all',
  on: 'save-studio-flags:change.bit-on',
  off: 'save-studio-flags:change.bit-off',
};

const BIT_KEY: Record<'quadrant' | 'slot' | 'key' | 'boss' | 'door' | 'item' | 'areaEvent' | 'overlay' | 'other' | 'event', MessageKey> = {
  quadrant: 'save-studio-flags:bit.quadrant',
  slot: 'save-studio-flags:bit.slot',
  key: 'save-studio-flags:bit.key',
  boss: 'save-studio-flags:bit.boss',
  door: 'save-studio-flags:bit.door',
  item: 'save-studio-flags:bit.item',
  areaEvent: 'save-studio-flags:bit.area-event',
  overlay: 'save-studio-flags:bit.overlay',
  other: 'save-studio-flags:bit.other',
  event: 'save-studio-flags:bit.event',
};

const WORLD_KEY: Record<'light' | 'dark', MessageKey> = { light: 'game-labels:group.lightWorld', dark: 'game-labels:group.darkWorld' };

const NO_FILTER: FlagFilter = { source: 'rooms', text: '', mode: 'all' };

const NO_PICKS: Record<FlagSource, string | null> = { rooms: null, overworld: null, ledger: null };

const BYTE_BITS = 8;

const WORD_BITS = 16;

const NIBBLE_BITS = 4;

const HEX_RADIX = 16;

/** The first overworld area of the Dark World. */
const DARK_WORLD_FIRST_AREA = 0x40;

/** A chest of a room keeps its bit at this mask shifted by the chest's number. */
const CHEST_SLOT_BASE = 0x10;

/** The room word, low to high: four quadrants seen, six chest or key slots, key or item taken, boss beaten, four doors. */
const ROOM_BIT = { quadrantLast: 3, slotFirst: 4, slotLast: 9, key: 10, boss: 11, doorLast: 15 };

/** The bits of an overworld byte the game gives a meaning. */
const AREA_BIT = { overlay: 1, event: 5, item: 6 };

export {
  AREA_BIT, BIT_KEY, BYTE_BITS, CHANGE_KEY, CHEST_SLOT_BASE, DARK_WORLD_FIRST_AREA, FIELD_PREFIX, FLAGS_TAB_ID, FLAGS_TAB_ORDER, FLAG_MODES,
  FLAG_SOURCES, HEX_RADIX, MODE_KEY, NIBBLE_BITS, NO_FILTER, NO_PICKS, RESET_KEY, ROOM_BIT, SOURCE_KEY, VALUE_KEY, WORD_BITS,
  WORLD_KEY,
};
