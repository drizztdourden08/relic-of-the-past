/* @layer shared-hud @kind types */
import type { PlacedNode } from '../engine/engine.type';
import type { Rect, Size } from '../layouts/geometry.type';

interface Spot { x: number; y: number }

interface HudTouchSpot extends Spot { slot: number; size: number; button: string; label: string }

interface HudTouchPad {
  spots: readonly HudTouchSpot[];
  blocks: readonly Rect[];
  free: Rect;
  view: Size;
  zoom: number;
}

interface Move { from: Spot; to: Spot; by: number }

interface ButtonHolder { slot: PlacedNode; holder: PlacedNode; button?: PlacedNode }

interface Span { at: number; length: number }

type Side = 'start' | 'middle' | 'end';

interface Corner { side: -1 | 0 | 1; room: number }

interface BandPlace { side: Side; rect: Rect }

export type { BandPlace, ButtonHolder, Corner, HudTouchPad, HudTouchSpot, Move, Side, Span, Spot };
