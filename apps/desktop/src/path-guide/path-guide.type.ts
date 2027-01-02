/* @layer renderer-lib @kind types */
import type { CheckSpot } from '@rotp/randomizer';
import type { AtlasCheckRecord } from '@rotp/game-data/world-atlas';
import type { PathHidden } from '@rotp/features';
import type { RibbonMesh, RibbonPoint, RibbonWhirl, ViewportInfo } from '@rotp/game-core';
import type { AtlasGraph, AtlasMoves, HiddenWay, LegKey, Possessions, RouteLock } from '@rotp/navigation';
import type { LogicTrickId } from '@rotp/randomizer';
import type { PathStep } from '@app/stores/path-guide-store';

interface PathAsk {
  target: string;
  isOpen: boolean;
  tricks: string;
}

interface PathSpot {
  floor: number;
  row: number;
  column: number;
}

type IsWalked = (spot: PathSpot) => boolean;

interface PathStand {
  isIndoors: boolean;
  index: number;
  spot: PathSpot;
}

interface PathOrder {
  target: string;
  stand: PathStand;
  cameFrom: number | null;
  seenRooms: readonly number[];
  moves: AtlasMoves;
  has: Omit<Possessions, 'cameFrom'>;
  spots: Readonly<Record<string, CheckSpot>>;
}

interface PathOrderSlip extends PathOrder {
  id: number;
}

type PathEnd = 'door' | 'jump' | 'check';

interface PathWork {
  at: number;
  isRoomDoor: boolean;
}

type PathShut = 'pegs' | 'switch' | 'room';

interface PathLeg {
  cells: readonly PathSpot[];
  free: number;
  hiddenAt: number | null;
  hiddenBy: HiddenWay | null;
  isGoalHidden: boolean;
  workAt: number | null;
  hasWork: boolean;
  lock: RouteLock | null;
  isRoomDoor: boolean;
  stops: readonly number[];
  works: readonly PathWork[];
  shut: PathShut | null;
  key: LegKey | null;
  trick: LogicTrickId | null;
  landing: number | null;
  beyond: readonly PathSpot[];
  jumps: readonly number[];
  end: PathEnd;
  step: PathStep | null;
  atDoor: boolean;
  walk: number | null;
  screens: number;
  isDark: boolean;
}

type PathReply = { kind: 'leg'; leg: PathLeg } | { kind: 'money' | 'key' | 'not-yet' | 'unknown' };

interface PathReplySlip {
  id: number;
  reply: PathReply;
}

interface PathAtlas {
  graph: AtlasGraph;
  checks: Readonly<Record<string, AtlasCheckRecord>>;
}

interface WorkerAtlas extends Pick<PathAtlas, 'checks'> {
  graphOf: (moves: AtlasMoves) => AtlasGraph;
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

interface PathShown {
  ways: readonly DrawnWay[];
  light: number;
}

interface LegDrawing {
  show: (leg: PathLeg, origin: RibbonPoint, stopsAtHidden: boolean) => boolean;
  leave: () => void;
  move: (feet: RibbonPoint, seconds: number) => boolean;
  shown: () => PathShown;
  isShown: () => boolean;
}

interface ArrivalGoal { key: string; point: RibbonPoint; step: PathStep }

interface Arrival {
  aim: (goal: ArrivalGoal | null, isSaid: boolean) => void;
  forget: () => void;
  reaches: (feet: RibbonPoint, seconds: number) => boolean;
}

interface PlaceWatch {
  look: (viewport: ViewportInfo) => boolean;
  wait: () => true;
  isTurn: () => boolean;
  refuse: () => void;
  hasLeftRefusal: () => boolean;
  place: () => string;
  isSettled: () => boolean;
}

interface PathGuide {
  frame: (input: { viewport: ViewportInfo; seconds: number; hidden: PathHidden }) => PathShown;
  stop: () => void;
}

interface PathFinder {
  ask: (order: PathOrder) => Promise<PathReply>;
  stop: () => void;
}

export type {
  Arrival, ArrivalGoal, DrawnWay, IsWalked, LegDrawing, LegShape, PathAsk, PathAtlas, PathEnd, PathFinder, PathGuide, PathLeg, PathOrder, PathOrderSlip, PathReply,
  PathReplySlip, PathShut, PathSpot, PathStand, PlaceWatch, WorkerAtlas,
};
