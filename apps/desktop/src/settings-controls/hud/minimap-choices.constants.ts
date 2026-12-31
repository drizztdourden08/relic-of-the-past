/* @layer renderer-app @kind config */
import { msg } from '@drizztdourden08/brock-core/i18n';

const mapLooks = [
  { value: 'hud', label: msg('settings-hud:option.maps.hud.label') },
  { value: 'original', label: msg('settings-hud:option.maps.original.label') },
];
const minimapPlaces = [
  { value: 'hud', label: msg('settings-hud:option.minimap.hud.label') },
  { value: 'on', label: msg('settings-hud:option.minimap.on.label') },
  { value: 'outside', label: msg('settings-hud:option.minimap.outside.label') },
  { value: 'dungeons', label: msg('settings-hud:option.minimap.dungeons.label') },
  { value: 'off', label: msg('settings-hud:option.minimap.off.label') },
];
const minimapShapes = [
  { value: 'hud', label: msg('settings-hud:option.minimap.hud.label') },
  { value: 'round', label: msg('settings-hud:option.minimap-shape.round.label') },
  { value: 'square', label: msg('settings-hud:option.minimap-shape.square.label') },
];
const minimapZooms = [
  { value: 'near', label: msg('settings-hud:option.minimap-zoom.near.label') },
  { value: 'middle', label: msg('settings-hud:option.minimap-zoom.middle.label') },
  { value: 'far', label: msg('settings-hud:option.minimap-zoom.far.label') },
  { value: 'room', label: msg('settings-hud:option.minimap-zoom.room.label') },
];
const minimapCorners = [
  { value: 'top-left', label: msg('settings-hud:option.minimap-corner.top-left.label') },
  { value: 'top-right', label: msg('settings-hud:option.minimap-corner.top-right.label') },
  { value: 'bottom-left', label: msg('settings-hud:option.minimap-corner.bottom-left.label') },
  { value: 'bottom-right', label: msg('settings-hud:option.minimap-corner.bottom-right.label') },
];
const minimapSigns = [
  { value: 'doors', label: msg('settings-hud:option.minimap-signs.doors.label') },
  { value: 'caves', label: msg('settings-hud:option.minimap-signs.caves.label') },
  { value: 'stairs', label: msg('settings-hud:option.minimap-signs.stairs.label') },
  { value: 'chests', label: msg('settings-hud:option.minimap-signs.chests.label') },
  { value: 'name', label: msg('settings-hud:option.minimap-signs.name.label') },
];

export { mapLooks, minimapCorners, minimapPlaces, minimapShapes, minimapSigns, minimapZooms };
