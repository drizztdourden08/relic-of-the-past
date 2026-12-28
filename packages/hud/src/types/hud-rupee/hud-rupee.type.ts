/* @layer shared-hud @kind types */
import type { Value } from '../hud-value';

interface HudRupeeRule { upTo: Value; picture: string }

interface HudRupeeSpec { type: 'rupee'; rules?: HudRupeeRule[]; outline?: boolean }

export type { HudRupeeRule, HudRupeeSpec };
