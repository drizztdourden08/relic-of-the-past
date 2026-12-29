/* @layer shared-hud @kind logic */
import { USUAL_MAP } from './map-variables-table.constants';
import type { HudMapSource } from './variables.type';

const hudMapScope = (source: HudMapSource = USUAL_MAP): Record<string, number> => ({
  minimap: source.shown,
  minimap_corner: source.corner,
  minimap_shape: source.shape,
  minimap_size: source.size,
  minimap_reach: source.reach,
  minimap_strength: source.strength,
  minimap_name: source.hasName ? 1 : 0,
});

export { hudMapScope };
