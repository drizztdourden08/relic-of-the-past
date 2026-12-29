/* @layer shared-hud @kind types */
import type { Rect } from '../../layouts/geometry.type';
import type { HudMenuFocusable } from '../menu-view.type';

interface Heading { along: 'x' | 'y'; sign: 1 | -1 }

interface Measured { target: HudMenuFocusable; ahead: number; overlaps: boolean; cost: number }

interface CursorMove { from: Rect; ahead: readonly Measured[]; heading: Heading }

export type { CursorMove, Heading, Measured };
