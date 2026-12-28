/* @layer shared-hud @kind types */
import type { HudControlsSpec } from '../../types/hud-controls';
import type { HudNode, HudRepeatSpec } from '../../types/hud-node';

type Repeater = HudRepeatSpec | HudControlsSpec;

interface FocusPlace { node: HudNode; repeats: readonly Repeater[] }

export type { FocusPlace, Repeater };
