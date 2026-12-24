/* @layer shared-hud @kind types */
import type { HudNode, HudRepeatSpec } from '../../types/hud-node';

interface FocusPlace { node: HudNode; repeats: readonly HudRepeatSpec[] }

export type { FocusPlace };
