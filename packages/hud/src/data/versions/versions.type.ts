/* @layer shared-hud @kind types */
import type { HudListName } from '../../types/hud-interact';

interface HudVersionSource { from: HudListName; only?: string[] }

export type { HudVersionSource };
