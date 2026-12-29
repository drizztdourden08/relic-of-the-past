/* @layer shared-hud @kind constants */
import type { HudElementSpec } from '../../types/hud-node';

const PART_VALUES: Partial<Record<HudElementSpec['type'], readonly string[]>> = {
  bar: ['value', 'max', 'segments', 'gap'],
  controller: ['width'],
  glyph: ['slot'],
  hero: ['zoom', 'turn'],
  link: ['width', 'dot', 'slot'],
  map: ['reach', 'sign'],
  slot: ['index'],
  snapshot: ['dim'],
};

const POSE_VALUES: readonly string[] = ['time', 'step'];

const PICTURES_VALUES: readonly string[] = ['from', 'to'];

export { PART_VALUES, PICTURES_VALUES, POSE_VALUES };
