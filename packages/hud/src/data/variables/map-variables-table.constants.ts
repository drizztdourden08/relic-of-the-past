/* @layer shared-hud @kind constants */
import type { HudMapSource, HudVariableDef } from './variables.type';

const MAP_VARIABLES: readonly HudVariableDef[] = [
  { name: 'minimap', note: { key: 'hud:variable.minimap.note' } },
  { name: 'minimap_corner', note: { key: 'hud:variable.minimap-corner.note' } },
  { name: 'minimap_shape', note: { key: 'hud:variable.minimap-shape.note' } },
  { name: 'minimap_size', note: { key: 'hud:variable.minimap-size.note' } },
  { name: 'minimap_reach', note: { key: 'hud:variable.minimap-reach.note' } },
  { name: 'minimap_strength', note: { key: 'hud:variable.minimap-strength.note' } },
  { name: 'minimap_name', note: { key: 'hud:variable.minimap-name.note' } },
];

const USUAL_MAP: HudMapSource = { shown: 0, corner: 4, shape: 0, size: 12, reach: 44, strength: 90, hasName: true };

export { MAP_VARIABLES, USUAL_MAP };
