/* @layer renderer-app @kind types */
import type { SessionStatus } from '@drizztdourden08/brock-randomizer/session';
import type { CheckId, ItemId } from '@rotp/game-data';
import type { ForeignOwners, ItemKey, Placement } from '@rotp/randomizer';

type TrackerSlice = {
  items: readonly ItemId[];
  completed: readonly CheckId[];
  eventsOn: readonly CheckId[];
  eventsOff: readonly CheckId[];
  reported: readonly string[];
  leftOpen: readonly string[];
  bottleMarks: readonly string[];
  hearts: number;
  bottles: number;
  gifts: readonly ItemKey[];
};

type SessionSlice = {
  kind: string | null;
  status: SessionStatus;
  placement: Placement | null;
  foreignOwners: ForeignOwners;
  streamer: boolean;
};

type SpriteSlice = { romFile: string | null; available: boolean; base: string; revision: number };

type NamesSlice = Readonly<Record<string, string>>;

type SliceFact = readonly string[] | number;

type SliceFacts = Readonly<Record<string, SliceFact>>;

type Watch = (listener: () => void) => () => void;

export type { NamesSlice, SessionSlice, SliceFact, SliceFacts, SpriteSlice, TrackerSlice, Watch };
