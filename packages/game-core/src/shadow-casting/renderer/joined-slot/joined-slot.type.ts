/* @layer bridge-wasm @kind types */
import type { Layer } from '../../gl-passes';
import type { LightScene, ScenePiece } from '../../height-scene';
import type { Rect } from '../../joined-land';
import type { SceneSlot } from '../renderer.type';

type SkyLayer = 'light' | 'flash';

interface JoinedSources {
  surface: Layer;
  plan: Layer;
  marksAndLand: Layer;
  tint: Layer;
  marks: Layer | null;
  glass: Layer | null;
  added: Layer | null;
}

interface LayerCopy {
  copy: Layer;
  stamp: number;
}

interface LayerToMove {
  layer: Layer;
  sort: 'heights' | 'colors';
  halves?: number;
}

interface JoinedSlot extends SceneSlot {
  window: Rect | null;
  isInside: boolean;
  sources: JoinedSources | null;
  laid: readonly ScenePiece[];
  changed: readonly Rect[];
  waiting: readonly Rect[];
  baked: SceneSlot['baked'];
  lit: Record<SkyLayer | 'lamps', Rect | null>;
  spares: Map<string, Layer[]>;
  ahead: { window: Rect; copies: Map<Layer, LayerCopy> } | null;
  stamps: WeakMap<Layer, number>;
  idle: number;
  panes: Map<LightScene, WebGLTexture>;
}

export type { JoinedSlot, JoinedSources, LayerCopy, LayerToMove, SkyLayer };
