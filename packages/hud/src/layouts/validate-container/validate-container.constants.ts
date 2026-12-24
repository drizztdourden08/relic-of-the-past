/* @layer shared-hud @kind constants */
import { HUD_CONTAINER_FIELDS, fieldNames } from '../../schema';
import { BOX_KEYS } from '../validate-box';
import type { HudGridJustifyItems } from '../../types/hud-node';

const DIRECTIONS = ['row', 'column'] as const;
const JUSTIFY = ['start', 'center', 'end', 'between', 'around', 'evenly'] as const;
const ALIGN = ['start', 'center', 'end'] as const;
const GRID_JUSTIFY_ITEMS: readonly HudGridJustifyItems[] = ['start', 'center', 'end', 'stretch'];

const CONTAINER_KEYS: readonly string[] = [...BOX_KEYS, 'kind', 'layout'];
const FLEX_KEYS: readonly string[] = [...CONTAINER_KEYS, ...fieldNames(HUD_CONTAINER_FIELDS.flex)];
const GRID_KEYS: readonly string[] = [...CONTAINER_KEYS, ...fieldNames(HUD_CONTAINER_FIELDS.grid)];
const RING_KEYS: readonly string[] = [...CONTAINER_KEYS, ...fieldNames(HUD_CONTAINER_FIELDS.ring)];

export {
  ALIGN,
  DIRECTIONS,
  FLEX_KEYS,
  GRID_JUSTIFY_ITEMS,
  GRID_KEYS,
  JUSTIFY,
  RING_KEYS,
};
