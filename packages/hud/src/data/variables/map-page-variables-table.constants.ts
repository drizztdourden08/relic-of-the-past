/* @layer shared-hud @kind constants */
import type { HudVariableDef } from './variables.type';

const MAP_ENTRY_VARIABLES: readonly HudVariableDef[] = [
  { name: 'on_map', note: { key: 'hud:variable.on-map.note' } },
  { name: 'map_left', note: { key: 'hud:variable.map-left.note' } },
  { name: 'map_top', note: { key: 'hud:variable.map-top.note' } },
  { name: 'map_wide', note: { key: 'hud:variable.map-wide.note' } },
  { name: 'map_tall', note: { key: 'hud:variable.map-tall.note' } },
  { name: 'here', note: { key: 'hud:variable.here.note' } },
  { name: 'boss', note: { key: 'hud:variable.boss.note' } },
  { name: 'seen', note: { key: 'hud:variable.seen.note' } },
  { name: 'chests', note: { key: 'hud:variable.chests.note' } },
  { name: 'big_chests', note: { key: 'hud:variable.big-chests.note' } },
  { name: 'locked_doors', note: { key: 'hud:variable.locked-doors.note' } },
  { name: 'stairs_up', note: { key: 'hud:variable.stairs-up.note' } },
  { name: 'stairs_down', note: { key: 'hud:variable.stairs-down.note' } },
];

const MAP_PAGE_VARIABLES: readonly HudVariableDef[] = [
  { name: 'map_floors', note: { key: 'hud:variable.map-floors.note' } },
  { name: 'map_floors_named', note: { key: 'hud:variable.map-floors-named.note' } },
  { name: 'map_ready', note: { key: 'hud:variable.map-ready.note' } },
  { name: 'map_alone', note: { key: 'hud:variable.map-alone.note' } },
  { name: 'world_ready', note: { key: 'hud:variable.world-ready.note' } },
  { name: 'world_cursor', note: { key: 'hud:variable.world-cursor.note' } },
  { name: 'bird_asked', note: { key: 'hud:variable.bird-asked.note' } },
  { name: 'bird_by_number', note: { key: 'hud:variable.bird-by-number.note' } },
  { name: 'other_world', note: { key: 'hud:variable.other-world.note' } },
  { name: 'map_x', note: { key: 'hud:variable.map-x.note' } },
  { name: 'map_y', note: { key: 'hud:variable.map-y.note' } },
  { name: 'map_width', note: { key: 'hud:variable.map-width.note' } },
  { name: 'map_height', note: { key: 'hud:variable.map-height.note' } },
  { name: 'map_zoom', note: { key: 'hud:variable.map-zoom.note' } },
  { name: 'has_compass', note: { key: 'hud:variable.has-compass.note' } },
  { name: 'dungeon_chests', note: { key: 'hud:variable.dungeon-chests.note' } },
  { name: 'dungeon_chests_open', note: { key: 'hud:variable.dungeon-chests-open.note' } },
];

const MAP_ENTRY_NUMBERS: Readonly<Record<string, number>> = Object.fromEntries(MAP_ENTRY_VARIABLES.map(({ name }) => [name, 0]));

const NO_MAP_PAGE: Readonly<Record<string, number>> = {
  ...Object.fromEntries(MAP_PAGE_VARIABLES.map(({ name }) => [name, 0])), map_zoom: 1,
};

export { MAP_ENTRY_NUMBERS, MAP_ENTRY_VARIABLES, MAP_PAGE_VARIABLES, NO_MAP_PAGE };
