/* @layer renderer-hud @kind types */
import type { HudMapSignName } from '@rotp/hud';

interface MapPiece {
  key: string;
  x: number;
  y: number;
  rows: readonly string[];
  focus?: boolean;
}

type MapMarkKind = HudMapSignName;

interface MapMark { kind: MapMarkKind; x: number; y: number }

type MapDoorwayKind = 'open' | 'entry' | 'small-key' | 'big-key' | 'shutter' | 'broken' | 'stairs';

interface MapDoorway { kind: MapDoorwayKind; x: number; y: number; along: 'x' | 'y' }

interface MapPose { x: number; y: number; turn: number }

interface MapBox { x: number; y: number; w: number; h: number }

interface MapCamera { x: number; y: number; zoom: number }

interface HudMapView {
  pieces: readonly MapPiece[];
  marks: readonly MapMark[];
  doors: readonly MapDoorway[];
  pose: () => MapPose | null;
  turns?: boolean;
  box?: MapBox;
  camera?: MapCamera;
}

interface HudMapContent { around: HudMapView | null; floor: HudMapView | null }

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
  grid: string | null;
  glow: string | null;
  door: string;
  doorEdge: string;
  key: string;
  bigKey: string;
  slat: string;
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

interface HudMapSignProps { sign: MapMarkKind; mark: string; edge: string; side: number }

interface PaintedPiece { floor: HTMLCanvasElement; edge: HTMLCanvasElement | null }

export type {
  HudMapContent, HudMapProps, HudMapSignProps, HudMapView, MapBox, MapCamera, MapDoorway, MapDoorwayKind, MapLook, MapMark, MapMarkKind, MapPiece, MapPose, MapSight,
  MapTone, PaintedPiece, ToneRun,
};
