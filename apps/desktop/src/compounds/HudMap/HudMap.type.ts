/* @layer renderer-hud @kind types */
import type { HudWorldView } from '../HudWorldMap';

interface MapPiece {
  key: string;
  x: number;
  y: number;
  rows: readonly string[];
  focus?: boolean;
}

type MapMarkKind =
  | 'door' | 'way-in' | 'hole' | 'warp' | 'stairs' | 'chest' | 'chest-open' | 'big-chest' | 'big-chest-open'
  | 'small-key-door' | 'big-key-door' | 'boss';

interface MapMark { kind: MapMarkKind; x: number; y: number }

interface MapPose { x: number; y: number; turn: number }

interface MapBox { x: number; y: number; w: number; h: number }

interface MapCamera { x: number; y: number; zoom: number }

interface HudMapView {
  pieces: readonly MapPiece[];
  marks: readonly MapMark[];
  pose: () => MapPose | null;
  turns?: boolean;
  box?: MapBox;
  camera?: MapCamera;
}

interface HudMapContent { around: HudMapView | null; floor: HudMapView | null; world?: HudWorldView | null }

interface MapLook {
  high: string;
  mid: string;
  low: string;
  step: string;
  unseen: string;
  edge: string | null;
  focus: string | null;
  mark: string;
  markEdge: string;
  hero: string;
}

interface MapSight { x: number; y: number; scale: number; turn: number }

interface HudMapProps {
  view: HudMapView;
  look: MapLook;
  follows: boolean;
  reach: number;
  sign: number;
  width: number;
  height: number;
}

type MapTone = 'high' | 'mid' | 'low' | 'step' | 'unseen';

interface ToneRun { y: number; from: number; cells: number; tone: MapTone }

interface PaintedPiece { floor: HTMLCanvasElement; edge: HTMLCanvasElement | null }

export type {
  HudMapContent, HudMapProps, HudMapView, MapBox, MapCamera, MapLook, MapMark, MapMarkKind, MapPiece, MapPose, MapSight,
  MapTone, PaintedPiece, ToneRun,
};
