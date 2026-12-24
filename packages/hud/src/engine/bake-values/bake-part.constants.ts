/* @layer shared-hud @kind constants */
import type { HudElementSpec } from '../../types/hud-node';

const PART_VALUES: Partial<Record<HudElementSpec['type'], readonly string[]>> = {
  bar: ['value', 'max', 'segments', 'gap'],
  glyph: ['slot'],
  hero: ['zoom'],
  link: ['width', 'dot'],
  slot: ['index'],
  snapshot: ['dim'],
};

const POSE_VALUES: readonly string[] = ['time', 'step'];

export { PART_VALUES, POSE_VALUES };
