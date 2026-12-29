/* @layer renderer-lib @kind types */
import type { AtlasCheckRecord } from '@rotp/game-data/world-atlas';
import type { PathHidden } from '@rotp/features';
import type { RibbonMesh, RibbonPoint, RibbonWhirl, ViewportInfo } from '@rotp/game-core';
import type { AtlasGraph, Possessions } from '@rotp/navigation';

interface PathAsk {
  target: string;
  isOpen: boolean;
}

interface PathSpot {
  floor: number;
  row: number;
  column: number;
}

interface PathStand {
  isIndoors: boolean;
  index: number;
  spot: PathSpot;
}

interface PathOrder {
  target: string;
  stand: PathStand;
  cameFrom: number | null;
  has: Omit<Possessions, 'cameFrom'>;
}

interface PathOrderSlip extends PathOrder {
  id: number;
}

type PathEnd = 'door' | 'jump' | 'check';

interface PathLeg {
  cells: readonly PathSpot[];
  free: number;
  hiddenAt: number | null;
  jumps: readonly number[];
  end: PathEnd;
  walk: number | null;
  screens: number;
  isDark: boolean;
}

type PathReply = { kind: 'leg'; leg: PathLeg } | { kind: 'not-yet' } | { kind: 'unknown' };

interface PathReplySlip {
  id: number;
  reply: PathReply;
}

interface PathAtlas {
  graph: AtlasGraph;
  checks: Readonly<Record<string, AtlasCheckRecord>>;
}

interface LegShape {
  points: RibbonPoint[];
  whirls: RibbonWhirl[];
}

interface DrawnWay {
  mesh: RibbonMesh;
  from: number;
  grown: number;
  fade: number;
  isLeaving: boolean;
}

interface PathFrameInput {
  viewport: ViewportInfo;
  seconds: number;
  hidden: PathHidden;
}

interface PathGuide {
  frame: (input: PathFrameInput) => { ways: readonly DrawnWay[]; light: number };
  stop: () => void;
}

interface PathFinder {
  ask: (order: PathOrder) => Promise<PathReply>;
  stop: () => void;
}

export type {
  DrawnWay, LegShape, PathAsk, PathAtlas, PathEnd, PathFinder, PathFrameInput, PathGuide, PathLeg, PathOrder, PathOrderSlip, PathReply, PathReplySlip, PathSpot, PathStand,
};
