/* @layer bridge-wasm @kind types */
import type { AskKind, HideNote, HideRules, HideTable, Spot } from '@rotp/play-modes';
import type { Pose } from '@rotp/play-together';
import type { createNames } from './create-names';
import type { HideLink } from './hide-link.type';

interface KeeperEvents {
  note: (from: string, note: HideNote) => void;
  piece: (from: string, bytes: Uint8Array) => void;
}

interface ToldTable {
  table: HideTable;
  now: number;
}

interface AskedFor {
  from: string;
  want: AskKind;
  player?: string;
}

interface TableKeeper {
  now: () => number;
  table: () => HideTable | null;
  isHost: () => boolean;
  open: (rules: HideRules) => void;
  answer: (asked: AskedFor) => void;
  hear: (from: string, told: ToldTable) => void;
  away: (player: string) => void;
  tick: () => void;
}

interface RoundJudge {
  seal: (spot: Spot) => void;
  claim: (hider: string, spot: Spot) => void;
}

interface KeeperParts {
  link: HideLink;
  me: string;
  events: KeeperEvents;
  names: ReturnType<typeof createNames>;
  tablesOf: (tellTable: (told: ToldTable) => void) => TableKeeper;
  judge: RoundJudge | null;
}

type MakeKeeper = (events: KeeperEvents) => Keeper;

interface HeldPose {
  pose: Pose;
  heardAt: number;
}

interface Keeper {
  me: string;
  judge: RoundJudge | null;
  now: () => number;
  table: () => HideTable | null;
  open: (rules: HideRules) => void;
  ask: (want: AskKind, player?: string) => void;
  tell: (note: HideNote, to?: string) => void;
  sendPiece: (bytes: Uint8Array) => void;
  poses: () => ReadonlyMap<string, Pose>;
  tick: () => void;
  close: () => void;
}

export type { AskedFor, HeldPose, Keeper, KeeperEvents, KeeperParts, MakeKeeper, RoundJudge, TableKeeper, ToldTable };
