/* @layer renderer-hud @kind types */
import type { HudBoxStyle, HudElementSpec, HudRadius, HudState, HudTransition, PlacedNode } from '@rotp/hud';
import type { HudMenuDrawing, HudMenuValues } from '../../hud-menu-drawing.type';
import type { StyleScope } from '../hud-node-style.type';

type HudRect = PlacedNode['rect'];

interface HudPoint { x: number; y: number }

interface DrawTransform { zoom: number; x: number; y: number }

interface DrawClip { rect: HudRect; radius?: HudRadius; scope: StyleScope }

interface NodeDrawing {
  scope: StyleScope;
  zoom: number;
  clip: DrawClip | null;
  address: string | null;
  link?: readonly HudPoint[];
}

interface DrawnNode extends PlacedNode { draw?: NodeDrawing }

interface TreeEntry { placed: PlacedNode; parent: number; isPageRoot: boolean }

interface DrawInput {
  nodes: readonly PlacedNode[];
  dataScope: StyleScope;
  palette?: Readonly<Record<string, string>>;
  menu?: HudMenuDrawing;
}

interface DrawState {
  source: PlacedNode;
  drawn: DrawnNode;
  isShown: boolean;
  isTouched: boolean;
  hasFocus: boolean;
  values: HudMenuValues | undefined;
  transform: DrawTransform;
  innerClip: DrawClip | null;
  transition: HudTransition | undefined;
}

type NodeLook = Omit<HudState, 'if'>;

interface ColouredElement { element: HudElementSpec; style: HudBoxStyle | undefined }

interface PlacedLook { rect: HudRect; zoom: number; inner: DrawTransform }

export type {
  ColouredElement, DrawClip, DrawInput, DrawnNode, DrawState, DrawTransform, HudPoint, HudRect, NodeDrawing, NodeLook,
  PlacedLook, TreeEntry,
};
