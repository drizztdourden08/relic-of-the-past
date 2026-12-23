/* @layer shared-hud @kind types */
import type { HudMenuFocusable } from '../menu-view.type';

interface Heading { along: 'x' | 'y'; sign: 1 | -1 }

interface Measured { target: HudMenuFocusable; ahead: number; overlaps: boolean; cost: number }

export type { Heading, Measured };
