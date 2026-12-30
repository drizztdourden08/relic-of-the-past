/* @layer shared-hud @kind types */
import type { HudControls, HudControlSpot, HudControlsSpec } from '../../types/hud-controls';
import type { HudNode } from '../../types/hud-node';
import type { ExpandState } from '../expand.type';

interface HeldSpot extends HudControlSpot { slot: number }

interface ControlCross { frame: readonly HudControlSpot[]; held: readonly HeldSpot[] }

interface ControlTop { left: readonly number[]; right: readonly number[] }

interface ControlGroups { top: ControlTop; face: ControlCross; dpad: ControlCross; more: readonly number[] }

interface ControlMetrics {
  box: number;
  step: number;
  rowStep: number;
  dpadStep: number;
  gap: number;
  rowGap: number;
  perRow: number;
  room: { w: number; h: number };
}

interface KeyFrameLook { pitch: number; lean: number }

interface FrameLook { lean: number; roomy: boolean }

type ExpandNode = (node: HudNode, state: ExpandState) => HudNode[];

interface ControlsPass {
  id: string;
  suffix: string;
  spec: HudControlsSpec;
  metrics: ControlMetrics;
  state: ExpandState;
  count: number;
  keys: number;
  fillOf: (slot: number) => number;
  dropOf: (slot: number) => number;
  dpadUnder?: string;
  reach: number;
  expandNode: ExpandNode;
}

interface ButtonWay { x: number; y: number; dpad: number; cross: number }

interface ButtonPlace { slot: number; size: number; left: number; top: number; way?: ButtonWay }

interface PassStart { id: string; spec: HudControlsSpec; controls: HudControls; state: ExpandState; expandNode: ExpandNode }

export type {
  ButtonPlace, ButtonWay, ControlCross, ControlGroups, ControlMetrics, ControlsPass, ControlTop, ExpandNode, FrameLook,
  KeyFrameLook, PassStart,
};
