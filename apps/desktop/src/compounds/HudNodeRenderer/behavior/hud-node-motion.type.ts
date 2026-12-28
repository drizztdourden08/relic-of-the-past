/* @layer renderer-hud @kind types */
import type { CSSProperties } from 'react';
import type { HudAnimation, HudBoxStyle, HudTransitionProperty, PlacedNode } from '@rotp/hud';
import type { NodeContext } from './drawn-node.type';

type MotionScope = Readonly<Record<string, number>>;

interface NodeAnimationInput {
  animations: readonly HudAnimation[] | undefined;
  nowMs: number;
  scope: MotionScope;
  reducedMotion: boolean;
  style: HudBoxStyle | undefined;
  displayScale: number;
}

interface SampledProperties {
  scale?: number; x?: number; y?: number; rotate?: number; opacity?: number; tint?: number;
  width?: number; height?: number;
}

interface NodeAnimationResult {
  css: CSSProperties;
  opacityMultiplier: number;
}

interface Ghost { placed: PlacedNode; context: NodeContext }

interface HudNodeMotionResult {
  renderNodes: readonly PlacedNode[];
  contextFor: (placed: PlacedNode) => NodeContext;
  styleFor: (placed: PlacedNode) => CSSProperties;
  moveFor: (placed: PlacedNode) => CSSProperties;
  opacityFor: (placed: PlacedNode) => number;
}

type CssPropertyTable = Readonly<Record<HudTransitionProperty, readonly string[]>>;

interface MotionInput {
  nodes: readonly PlacedNode[];
  dataScope: MotionScope;
  displayScale: number;
  clockOverrideMs?: number | null;
  isDrawn: (placed: PlacedNode) => boolean;
  contextOf: (placed: PlacedNode) => NodeContext;
}

interface NodeSnapshot { w: number; h: number; x: number; y: number; opacity: number }

export type {
  CssPropertyTable, Ghost, HudNodeMotionResult, MotionInput, MotionScope, NodeAnimationInput, NodeAnimationResult,
  NodeSnapshot, SampledProperties,
};
