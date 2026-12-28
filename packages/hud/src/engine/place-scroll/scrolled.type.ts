/* @layer shared-hud @kind types */
import type { Rect } from '../../layouts/geometry.type';
import type { MenuCursor } from '../engine.type';

type Axis = 'x' | 'y';

interface Span { from: number; to: number }

interface GoRound { area: Rect; axis: Axis; cursor: MenuCursor | undefined; gap: number }

export type { Axis, GoRound, Span };
