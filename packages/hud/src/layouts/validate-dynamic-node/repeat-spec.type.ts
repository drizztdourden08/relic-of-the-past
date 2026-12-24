/* @layer shared-hud @kind types */
import type { HudRepeatSpec } from '../../types/hud-node';

type RepeatSource = Pick<HudRepeatSpec, 'count' | 'list'>;

export type { RepeatSource };
