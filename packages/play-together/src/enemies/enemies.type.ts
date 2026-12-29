/* @layer shared-together @kind types */
type Seat = 0 | 1;

interface RoomCore {
  read: () => Uint8Array | null;
  write: (block: Uint8Array) => boolean;
  player: () => Uint8Array | null;
  turn: (players: readonly Uint8Array[], frame: number) => boolean;
  takeBlows: () => readonly Uint8Array[];
  blow: (bytes: Uint8Array) => boolean;
}

interface EnemyWaySetup {
  core: RoomCore;
  seat: Seat;
  isFirst: boolean;
  wait?: number;
  send: (bytes: Uint8Array<ArrayBuffer>) => void;
}

interface EnemyCounts {
  blows: number;
  refused: number;
  corrections: number;
  jumps: number;
  differences: number;
}

interface EnemyWay {
  step: () => void;
  hear: (bytes: Uint8Array) => void;
  partnerLeft: () => void;
  counts: () => EnemyCounts;
}

interface SlotBytes {
  slot: number;
  bytes: Uint8Array;
}

interface Goal {
  bytes: Uint8Array;
  part: number;
}

interface LeadMessage {
  term: number;
  frame: number;
  heardBlow: number;
  states: Uint8Array;
  whole: readonly SlotBytes[];
  moving: readonly SlotBytes[];
}

interface Blow {
  id: number;
  bytes: Uint8Array;
}

interface FollowMessage {
  player: Uint8Array;
  blows: readonly Blow[];
}

interface Moment {
  player: Uint8Array;
  blows: readonly Uint8Array[];
}

interface SameMessage {
  frame: number;
  ahead: number;
  proofFrame: number;
  proof: number;
  moments: readonly Moment[];
}

interface WholePart {
  frame: number;
  part: number;
  bytes: Uint8Array;
}

export type { Blow, EnemyCounts, EnemyWay, EnemyWaySetup, FollowMessage, Goal, LeadMessage, Moment, RoomCore, SameMessage, Seat, SlotBytes, WholePart };
