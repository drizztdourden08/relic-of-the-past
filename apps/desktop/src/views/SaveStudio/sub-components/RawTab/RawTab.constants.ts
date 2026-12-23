/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { SaveFieldGroup } from '@rotp/game-core';
import type { HexTint } from '@drizztdourden08/tessera/composites';
import type { RawFilter, RawMode, RawView } from './RawTab.type';

const RAW_TAB_ID = 'raw';

/** The Raw tab comes last, so every curated tab wins a jump to a field it edits. */
const RAW_TAB_ORDER = 99;

const RAW_MODES: readonly RawMode[] = ['all', 'named', 'unnamed', 'changed'];

const RAW_VIEWS: readonly RawView[] = ['hex', 'table'];

const GROUP_TINT: Record<SaveFieldGroup, HexTint> = {
  inventory: 'amber',
  equipment: 'green',
  counter: 'blue',
  dungeon: 'violet',
  progress: 'orange',
  world: 'teal',
  hook: 'pink',
  managed: 'rose',
};

const GROUP_KEY: Record<SaveFieldGroup, MessageKey> = {
  inventory: 'save-fields:group.inventory',
  equipment: 'save-fields:group.equipment',
  counter: 'save-fields:group.counter',
  dungeon: 'save-fields:group.dungeon',
  progress: 'save-fields:group.progress',
  world: 'save-fields:group.world',
  hook: 'save-fields:group.hook',
  managed: 'save-fields:group.managed',
};

const OWNER_KEY: Record<'game' | 'hook', MessageKey> = {
  game: 'save-fields:owner.game',
  hook: 'save-fields:owner.hook',
};

const MODE_KEY: Record<RawMode, MessageKey> = {
  all: 'save-studio-raw:mode.all',
  named: 'save-studio-raw:mode.named',
  unnamed: 'save-studio-raw:mode.unnamed',
  changed: 'save-studio-raw:mode.changed',
};

const VIEW_KEY: Record<RawView, MessageKey> = {
  hex: 'save-studio-raw:view.hex',
  table: 'save-studio-raw:view.table',
};

const FIELD_GROUPS: readonly SaveFieldGroup[] = ['inventory', 'equipment', 'counter', 'dungeon', 'progress', 'world', 'hook', 'managed'];

const NO_FILTER: RawFilter = { text: '', mode: 'all' };

const UNNAMED_KEY: MessageKey = 'save-studio-raw:field.unnamed';

/** The label of an edit to a byte that no single field names. */
const BYTE_CHANGE_KEY: MessageKey = 'save-studio-raw:change.byte';

/** The address of the first byte of a save file in the game's work memory. */
const WRAM_BASE = 0x7ef000;

const WRAM_DIGITS = 6;


const BYTE_DIGITS = 2;

const BYTE_MAX = 0xff;

/** The bits of a byte as shown: the highest first. */
const BIT_ORDER: readonly number[] = [7, 6, 5, 4, 3, 2, 1, 0];

const HEX_BYTE = /^[0-9a-f]{1,2}$/i;

const NO_OFFSETS: ReadonlySet<number> = new Set();

export {
  BIT_ORDER, BYTE_CHANGE_KEY, BYTE_DIGITS, BYTE_MAX, FIELD_GROUPS, GROUP_KEY, GROUP_TINT, HEX_BYTE, MODE_KEY, NO_FILTER, NO_OFFSETS,
  OWNER_KEY, RAW_MODES, RAW_TAB_ID, RAW_TAB_ORDER, RAW_VIEWS, UNNAMED_KEY, VIEW_KEY, WRAM_BASE, WRAM_DIGITS,
};
