/* @layer shared-hud @kind types */
import type { PlacedNode } from '../../engine/engine.type';
import type { Rect } from '../../layouts/geometry.type';
import type { HudMenuPress } from '../../types/hud-interact';
import type { HudMenu } from '../../types/hud-menu';

type HudTouchTarget =
  | { kind: 'node'; at: string; moves: boolean }
  | { kind: 'slot'; slot: number }
  | { kind: 'press'; on: HudMenuPress }
  | { kind: 'page'; to: string };

interface TouchArea { rect: Rect; target: HudTouchTarget }

interface HudTouchReading {
  menu: HudMenu;
  placed: readonly PlacedNode[];
  point: { x: number; y: number };
  reach: number;
  kinds: readonly HudTouchTarget['kind'][];
}

export type { HudTouchReading, HudTouchTarget, TouchArea };
