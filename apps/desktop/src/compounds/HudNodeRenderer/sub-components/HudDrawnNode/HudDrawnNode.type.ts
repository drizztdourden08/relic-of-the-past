/* @layer renderer-hud @kind types */
import type { CSSProperties, ReactNode } from 'react';
import type { HudBarSpec, HudBoxStyle, HudElementSpec, HudHeroPose, HudWordsReader, PlacedNode } from '@rotp/hud';
import type { DrawClip, NodeContext } from '../../behavior/drawn-node.type';
import type { StyleScope } from '../../behavior/hud-node-style.type';
import type { HudMenuDrawing } from '../../behavior/hud-menu-drawing.type';
import type { DrawOrigin, HudNodeContent } from '../../HudNodeRenderer.type';

interface DrawnSurface {
  nodes: readonly PlacedNode[];
  scale: number;
  origin: DrawOrigin;
  content: HudNodeContent;
  spritesBase: string;
  dataScope: StyleScope;
  words?: HudWordsReader;
  menu?: HudMenuDrawing;
  clockOverrideMs?: number | null;
}

interface HudDrawnNodeProps {
  placed: PlacedNode;
  context: NodeContext;
  surface: DrawnSurface;
  opacity: number;
  motionStyle: CSSProperties;
  moveStyle?: CSSProperties;
  press?: () => void;
}

interface ClipBoxProps {
  clip: DrawClip;
  surface: DrawnSurface;
  moveStyle?: CSSProperties;
  children: ReactNode;
}

interface DrawnPartProps { placed: PlacedNode; surface: DrawnSurface }

interface ArtBoxProps extends DrawnPartProps { children: ReactNode }

interface PicturePlateProps extends DrawnPartProps { look: Pick<HudBoxStyle, 'background' | 'picture' | 'texture'> }

interface PartProps<T extends HudElementSpec['type']> extends DrawnPartProps { spec: Extract<HudElementSpec, { type: T }> }

interface MapInsideProps {
  spec: PartProps<'map'>['spec'];
  map: NonNullable<HudNodeContent['map']>;
  dataScope: StyleScope;
  box: { width: number; height: number; sign: number };
}

interface HeroMoment { pose: HudHeroPose; tick: number }

interface LinePoint { x: number; y: number }

type Toward = NonNullable<HudBarSpec['toward']>;

export type { ArtBoxProps, ClipBoxProps, DrawnPartProps, DrawnSurface, HeroMoment, HudDrawnNodeProps, LinePoint, MapInsideProps, PartProps, PicturePlateProps, Toward };
