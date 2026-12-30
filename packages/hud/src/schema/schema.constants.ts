/* @layer shared-hud @kind constants */
import { fieldsOf } from './fields-of';
import { ACTION_TABLE } from './tables/action-table.constants';
import { FLEX_TABLE, GRID_TABLE, RING_TABLE } from './tables/container-tables.constants';
import { CLOCK_PART } from './tables/clock-part.constants';
import { CONTROL_PARTS, RUPEE_RULE_TABLE } from './tables/control-parts.constants';
import { FOCUS_TABLE, NEIGHBOUR_TABLE, PRESS_TABLE, STATE_TABLE } from './tables/focus-tables.constants';
import { INPUT_TABLE } from './tables/input-table.constants';
import { LIST_TABLE, SORT_TABLE } from './tables/list-tables.constants';
import { MAP_PART } from './tables/map-part.constants';
import { MENU_PARTS, POSE_TABLE } from './tables/menu-parts.constants';
import {
  CHOICE_TABLE, MENU_TABLE, PAGE_TABLE, PANEL_TABLE, QUICK_TABLE, VEIL_TABLE,
} from './tables/menu-tables.constants';
import { NODE_TABLE } from './tables/node-table.constants';
import {
  NOTICES_TABLE, NOTICE_PLACE_TABLE, NOTICE_SHOW_TABLE, NOTICE_TIMING_TABLE,
} from './tables/notice-tables.constants';
import { PLAY_PARTS } from './tables/play-parts.constants';
import { SHAPE_PICTURES_TABLE } from './tables/shape-pictures-table.constants';
import { FRAME_TABLE, STRETCHED_TABLE, TEXTURE_TABLE } from './tables/style-tables.constants';
import type { HudInputKind } from '../types';
import type {
  HudActionEntry, HudActionName, HudElementKind, HudElementTable, HudElementType, HudField, HudInputEntry, HudTableName,
} from './schema.type';

const ELEMENT_TABLE: HudElementTable = { ...PLAY_PARTS, ...CONTROL_PARTS, ...MAP_PART, ...CLOCK_PART, ...MENU_PARTS };

const HUD_ELEMENT_KINDS: readonly HudElementKind[] = (Object.keys(ELEMENT_TABLE) as HudElementType[])
  .map((type) => ({ ...ELEMENT_TABLE[type], type, fields: fieldsOf(ELEMENT_TABLE[type].fields) }));

const HUD_INPUT_KINDS: readonly HudInputEntry[] = (Object.keys(INPUT_TABLE) as HudInputKind[])
  .map((kind) => ({ ...INPUT_TABLE[kind], kind }));

const HUD_ACTIONS: readonly HudActionEntry[] = (Object.keys(ACTION_TABLE) as HudActionName[])
  .map((name) => ({ ...ACTION_TABLE[name], do: name, fields: fieldsOf(ACTION_TABLE[name].fields) }));

const HUD_NODE_FIELDS: readonly HudField[] = fieldsOf(NODE_TABLE);

const HUD_CONTAINER_FIELDS: Readonly<Record<'flex' | 'grid' | 'ring', readonly HudField[]>> = {
  flex: fieldsOf(FLEX_TABLE),
  grid: fieldsOf(GRID_TABLE),
  ring: fieldsOf(RING_TABLE),
};

const HUD_TABLES: Readonly<Record<HudTableName, readonly HudField[]>> = {
  focus: fieldsOf(FOCUS_TABLE),
  neighbours: fieldsOf(NEIGHBOUR_TABLE),
  press: fieldsOf(PRESS_TABLE),
  state: fieldsOf(STATE_TABLE),
  list: fieldsOf(LIST_TABLE),
  sort: fieldsOf(SORT_TABLE),
  menu: fieldsOf(MENU_TABLE),
  choice: fieldsOf(CHOICE_TABLE),
  page: fieldsOf(PAGE_TABLE),
  panel: fieldsOf(PANEL_TABLE),
  quick: fieldsOf(QUICK_TABLE),
  veil: fieldsOf(VEIL_TABLE),
  pose: fieldsOf(POSE_TABLE),
  frame: fieldsOf(FRAME_TABLE),
  stretched: fieldsOf(STRETCHED_TABLE),
  texture: fieldsOf(TEXTURE_TABLE),
  notices: fieldsOf(NOTICES_TABLE),
  'notice-show': fieldsOf(NOTICE_SHOW_TABLE),
  'notice-place': fieldsOf(NOTICE_PLACE_TABLE),
  'notice-timing': fieldsOf(NOTICE_TIMING_TABLE),
  'rupee-rule': fieldsOf(RUPEE_RULE_TABLE),
  'shape-pictures': fieldsOf(SHAPE_PICTURES_TABLE),
};

export { HUD_ACTIONS, HUD_CONTAINER_FIELDS, HUD_ELEMENT_KINDS, HUD_INPUT_KINDS, HUD_NODE_FIELDS, HUD_TABLES };
