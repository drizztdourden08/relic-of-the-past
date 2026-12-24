/* @layer shared-hud @kind types */
import type { HudElementSpec } from '../../types/hud-node';

type SpriteSpec = Extract<HudElementSpec, { type: 'sprite' }>;

export type { SpriteSpec };
