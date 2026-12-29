/* @layer renderer-app @kind config */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SectionDef } from '@drizztdourden08/brock-react';

const maps = [
  { value: 'hud', label: msg('settings-hud:option.maps.hud.label') },
  { value: 'original', label: msg('settings-hud:option.maps.original.label') },
];
const places = [
  { value: 'hud', label: msg('settings-hud:option.minimap.hud.label') },
  { value: 'on', label: msg('settings-hud:option.minimap.on.label') },
  { value: 'outside', label: msg('settings-hud:option.minimap.outside.label') },
  { value: 'dungeons', label: msg('settings-hud:option.minimap.dungeons.label') },
  { value: 'off', label: msg('settings-hud:option.minimap.off.label') },
];
const shapes = [
  { value: 'hud', label: msg('settings-hud:option.minimap.hud.label') },
  { value: 'round', label: msg('settings-hud:option.minimap-shape.round.label') },
  { value: 'square', label: msg('settings-hud:option.minimap-shape.square.label') },
];
const zooms = [
  { value: 'near', label: msg('settings-hud:option.minimap-zoom.near.label') },
  { value: 'middle', label: msg('settings-hud:option.minimap-zoom.middle.label') },
  { value: 'far', label: msg('settings-hud:option.minimap-zoom.far.label') },
  { value: 'room', label: msg('settings-hud:option.minimap-zoom.room.label') },
];
const corners = [
  { value: 'top-left', label: msg('settings-hud:option.minimap-corner.top-left.label') },
  { value: 'top-right', label: msg('settings-hud:option.minimap-corner.top-right.label') },
  { value: 'bottom-left', label: msg('settings-hud:option.minimap-corner.bottom-left.label') },
  { value: 'bottom-right', label: msg('settings-hud:option.minimap-corner.bottom-right.label') },
];
const signs = [
  { value: 'doors', label: msg('settings-hud:option.minimap-signs.doors.label') },
  { value: 'caves', label: msg('settings-hud:option.minimap-signs.caves.label') },
  { value: 'stairs', label: msg('settings-hud:option.minimap-signs.stairs.label') },
  { value: 'chests', label: msg('settings-hud:option.minimap-signs.chests.label') },
  { value: 'name', label: msg('settings-hud:option.minimap-signs.name.label') },
];

const percent = (value: number): string => `${value}%`;

const minimapSection: SectionDef = {
  id: 'hud-maps',
  title: msg('settings-hud:section.hud-maps.title'),
  items: [
    { key: 'hudMaps', label: msg('settings-hud:hud-maps.label'), description: msg('settings-hud:hud-maps.description'), keywords: 'map dungeon world screen original', control: { kind: 'choice', options: maps } },
    { key: 'worldMapWater', label: msg('settings-hud:world-map-water.label'), description: msg('settings-hud:world-map-water.description'), keywords: 'world map water river lake animation motion' },
    { key: 'worldMapClouds', label: msg('settings-hud:world-map-clouds.label'), description: msg('settings-hud:world-map-clouds.description'), keywords: 'world map clouds hide unseen unexplored fog' },
    { key: 'minimap', label: msg('settings-hud:minimap.label'), description: msg('settings-hud:minimap.description'), keywords: 'minimap map corner radar', control: { kind: 'choice', options: places } },
    { key: 'minimapShape', label: msg('settings-hud:minimap-shape.label'), description: msg('settings-hud:minimap-shape.description'), keywords: 'minimap round square shape', control: { kind: 'choice', options: shapes } },
    { key: 'minimapCorner', label: msg('settings-hud:minimap-corner.label'), description: msg('settings-hud:minimap-corner.description'), keywords: 'minimap corner place position', control: { kind: 'choice', options: corners } },
    { key: 'minimapSize', label: msg('settings-hud:minimap-size.label'), description: msg('settings-hud:minimap-size.description'), keywords: 'minimap size large small', control: { kind: 'range', min: 6, max: 16, step: 1, format: percent } },
    { key: 'minimapZoom', label: msg('settings-hud:minimap-zoom.label'), description: msg('settings-hud:minimap-zoom.description'), keywords: 'minimap zoom near far room', control: { kind: 'choice', options: zooms } },
    { key: 'minimapStrength', label: msg('settings-hud:minimap-strength.label'), description: msg('settings-hud:minimap-strength.description'), keywords: 'minimap opacity transparent strength', control: { kind: 'range', min: 40, max: 100, step: 5, format: percent } },
    { key: 'minimapSigns', label: msg('settings-hud:minimap-signs.label'), description: msg('settings-hud:minimap-signs.description'), keywords: 'minimap signs doors caves stairs chests name', control: { kind: 'multi', options: signs } },
    { key: 'minimapTurns', label: msg('settings-hud:minimap-turns.label'), description: msg('settings-hud:minimap-turns.description'), keywords: 'minimap turn rotate north' },
  ],
};

export { minimapSection };
