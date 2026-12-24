/* @layer renderer-components @kind types */
import type { HudRepeatSpec } from '@rotp/hud';

type ListSource = Omit<HudRepeatSpec, 'type' | 'child'>;

export type { ListSource };
