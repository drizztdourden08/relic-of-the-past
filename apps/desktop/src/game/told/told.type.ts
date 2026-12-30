/* @layer bridge-wasm @kind types */
import type { ItemId, ToldKind } from '@rotp/game-data';
import type { HintMessageArm, LocationKey, Placement, TrackerTells } from '@rotp/randomizer';
import type { ToldFacts } from '@app/stores/told-store';

interface KeptTold {
  seed: string;
  facts: ToldFacts;
}

interface ToldRound {
  placement: Placement;
  stops: readonly (() => void)[];
}

interface ToldRoundState {
  round: ToldRound | null;
}

interface RunFacts {
  opened: ReadonlySet<string>;
  named: ReadonlySet<string>;
  told: ReadonlyMap<string, ToldKind>;
  looks: ReadonlyMap<string, ItemId>;
  kinds: ReadonlyMap<string, ToldKind>;
}

interface TellingLimits {
  seed: TrackerTells | undefined;
  own: TrackerTells;
  isFinished: boolean;
  isRace: boolean;
}

interface RoomHint {
  finding_player: number;
  location: number;
}

interface RoomHintsState {
  places: readonly LocationKey[];
}

type SeedLines = readonly HintMessageArm[];

export type { KeptTold, RoomHint, RoomHintsState, RunFacts, SeedLines, TellingLimits, ToldRound, ToldRoundState };
