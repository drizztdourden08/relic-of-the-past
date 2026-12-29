/* @layer shared-hud @kind constants */
import type { HudElementSpec } from '../../types/hud-node';

const PART_VALUES: Partial<Record<HudElementSpec['type'], readonly string[]>> = {
  bar: ['value', 'max', 'segments', 'gap'],
  controller: ['width'],
  glyph: ['slot'],
  hero: ['zoom'],
  link: ['width', 'dot', 'slot'],
  slot: ['index'],
  snapshot: ['dim'],
};

const POSE_VALUES: readonly string[] = ['time', 'step'];

const CAP_VALUES: readonly string[] = ['edgeWidth', 'light', 'shade', 'pressed'];
const CAP_LETTER_VALUES: readonly string[] = ['size', 'x', 'y'];

const PICTURES_VALUES: readonly string[] = ['from', 'to'];

export { CAP_LETTER_VALUES, CAP_VALUES, PART_VALUES, PICTURES_VALUES, POSE_VALUES };
