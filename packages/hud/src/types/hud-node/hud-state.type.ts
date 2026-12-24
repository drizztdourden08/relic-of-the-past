/* @layer shared-types @kind types */
import type { HudBoxStyle } from '../hud-style';
import type { Paint, Value } from '../hud-value';

interface HudState { if: string; opacity?: Value; scale?: Value; style?: HudBoxStyle; color?: Paint }

export type { HudState };
