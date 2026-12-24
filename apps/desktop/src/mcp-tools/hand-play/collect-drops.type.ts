/* @layer renderer-app @kind types */
import type { DevCore, Point } from '@rotp/game-core';
import type { EndingStop, LiveScreen, MoveMethod, Pad, WalkStop } from './hand-play.type';
import type { GroundDrop } from './live-drops.type';

type DropFate = 'ground' | 'picked' | 'gone';

interface DropCase {
  drop: GroundDrop;
  fate: DropFate;
  method: MoveMethod;
  stop: WalkStop;
  tries: number;
  aimed: Point;
  reason?: string;
}

interface DropWatch {
  pad: Pad;
  cases: readonly DropCase[];
  method: MoveMethod;
  look: () => void;
}

interface DropRun {
  core: DevCore;
  live: LiveScreen;
  watch: DropWatch;
}

interface DropSpot {
  position: Point;
  steps: number;
}

interface DropTarget {
  item: DropCase;
  spot: DropSpot;
}

interface Stranding {
  home: Point;
  reason: string;
}

interface PlaceRound {
  halt: EndingStop | null;
  stranded: Stranding | null;
}

interface CollectedDrop extends GroundDrop {
  picked: boolean;
  method: MoveMethod;
  stop: WalkStop;
  reason?: string;
}

interface LeftDrop extends GroundDrop {
  reason: string;
}

interface CollectRound {
  drops: CollectedDrop[];
  left: LeftDrop[];
  stranded: Stranding | null;
}

export type {
  CollectRound, DropCase, DropRun, DropSpot, DropTarget, DropWatch, PlaceRound, Stranding,
};
