/* @layer shared-hud @kind constants */
import { HUD_ENTRY_VARIABLES } from './entry-variables-table.constants';
import { FILES_PAGE_VARIABLES } from './files-variables-table.constants';
import { MAP_PAGE_VARIABLES } from './map-page-variables-table.constants';
import { SIDE_VARIABLES } from './side-variables-table.constants';
import type { HudVariableDef } from './variables.type';

const ENTRY_NAMES = ['index', 'count', ...HUD_ENTRY_VARIABLES.map(({ name }) => name)];

const PROGRESS_VARIABLES: readonly HudVariableDef[] = [
  { name: 'pendants', note: { key: 'hud:variable.pendants.note' } },
  { name: 'pendants_max', note: { key: 'hud:variable.max-of.note', values: { name: 'pendants' } } },
  { name: 'crystals', note: { key: 'hud:variable.crystals.note' } },
  { name: 'crystals_max', note: { key: 'hud:variable.max-of.note', values: { name: 'crystals' } } },
  { name: 'sword_parts', note: { key: 'hud:variable.sword-parts.note' } },
  { name: 'sword_parts_max', note: { key: 'hud:variable.max-of.note', values: { name: 'sword_parts' } } },
  { name: 'heart_pieces', note: { key: 'hud:variable.heart-pieces.note' } },
  { name: 'heart_pieces_max', note: { key: 'hud:variable.max-of.note', values: { name: 'heart_pieces' } } },
  { name: 'items_owned', note: { key: 'hud:variable.items-owned.note' } },
  { name: 'items_max', note: { key: 'hud:variable.max-of.note', values: { name: 'items_owned' } } },
  { name: 'hearts_owned', note: { key: 'hud:variable.hearts-owned.note' } },
  { name: 'hearts_max', note: { key: 'hud:variable.max-of.note', values: { name: 'hearts_owned' } } },
  { name: 'dungeons_done', note: { key: 'hud:variable.dungeons-done.note' } },
  { name: 'dungeons_max', note: { key: 'hud:variable.max-of.note', values: { name: 'dungeons_done' } } },
  { name: 'in_dungeon', note: { key: 'hud:variable.in-dungeon.note' } },
  { name: 'riddle_basket', note: { key: 'hud:variable.riddle-basket.note' } },
  { name: 'attack', note: { key: 'hud:variable.attack.note' } },
  { name: 'defence', note: { key: 'hud:variable.defence.note' } },
  { name: 'play_minutes', note: { key: 'hud:variable.play-minutes.note' } },
  { name: 'play_hours', note: { key: 'hud:variable.play-hours.note' } },
  { name: 'play_minutes_rest', note: { key: 'hud:variable.play-minutes-rest.note' } },
  { name: 'file_number', note: { key: 'hud:variable.file-number.note' } },
  { name: 'race_place', note: { key: 'hud:variable.race-place.note' } },
  { name: 'race_racers', note: { key: 'hud:variable.race-racers.note' } },
];

const HUD_MENU_VARIABLES: readonly HudVariableDef[] = [
  { name: 'has_focus', note: { key: 'hud:variable.has-focus.note' } },
  { name: 'assigning', note: { key: 'hud:variable.assigning.note' } },
  { name: 'carrying', note: { key: 'hud:variable.carrying.note' } },
  { name: 'takes_button', note: { key: 'hud:variable.takes-button.note' } },
  { name: 'by_touch', note: { key: 'hud:variable.by-touch.note' } },
  { name: 'second_stick', note: { key: 'hud:variable.second-stick.note' } },
  { name: 'panels_open', note: { key: 'hud:variable.panels-open.note' } },
  { name: 'panel_focus', note: { key: 'hud:variable.panel-focus.note' } },
  { name: 'page_index', note: { key: 'hud:variable.page-index.note' } },
  { name: 'page_count', note: { key: 'hud:variable.page-count.note' } },
  { name: 'page_is_map', note: { key: 'hud:variable.page-is-map.note' } },
  { name: 'page_step', note: { key: 'hud:variable.page-step.note' } },
  { name: 'turned', note: { key: 'hud:variable.turned.note' } },
  { name: 'action_slot', note: { key: 'hud:variable.action-slot.note' } },
  { name: 'cancel_slot', note: { key: 'hud:variable.cancel-slot.note' } },
  { name: 'second_by_hold', note: { key: 'hud:variable.second-by-hold.note' } },
  { name: 'trigger_left_free', note: { key: 'hud:variable.trigger-left-free.note' } },
  { name: 'trigger_right_free', note: { key: 'hud:variable.trigger-right-free.note' } },
  ...SIDE_VARIABLES,
  ...ENTRY_NAMES.map((name) => ({
    name: `focus_${name}`, note: { key: 'hud:variable.under-cursor.note', values: { name } } as const,
  })),
  ...ENTRY_NAMES.map((name) => ({
    name: `picked_${name}`, note: { key: 'hud:variable.being-placed.note', values: { name } } as const,
  })),
  ...PROGRESS_VARIABLES,
  ...MAP_PAGE_VARIABLES,
  ...FILES_PAGE_VARIABLES,
];

export { HUD_MENU_VARIABLES };
