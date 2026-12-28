/* @layer shared-hud @kind types */
import type { HudControlSpot, HudControlsSpec } from '../../types/hud-controls';
import type { HudNode } from '../../types/hud-node';
import type { ExpandState } from '../expand.type';

interface HeldSpot extends HudControlSpot { slot: number }

interface ControlCross { frame: readonly HudControlSpot[]; held: readonly HeldSpot[] }

interface ControlGroups { face: ControlCross; dpad: ControlCross; more: readonly number[] }

interface ControlMetrics { box: number; step: number; gap: number; rowGap: number; perRow: number }

type ExpandNode = (node: HudNode, state: ExpandState) => HudNode[];

interface ControlsPass {
  id: string;
  suffix: string;
  spec: HudControlsSpec;
  metrics: ControlMetrics;
  state: ExpandState;
  count: number;
  expandNode: ExpandNode;
}

interface ButtonPlace { slot: number; size: number; left: number; top: number; way?: { x: number; y: number; dpad: number } }

export type {
  ButtonPlace, ControlCross, ControlGroups, ControlMetrics, ControlsPass, ExpandNode, HeldSpot,
};
