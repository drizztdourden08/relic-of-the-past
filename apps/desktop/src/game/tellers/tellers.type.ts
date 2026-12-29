/* @layer bridge-wasm @kind types */
import type { CheckId } from '@rotp/game-data';
import type { Placement, ReceiptTextSources, SeedTellers, Teller, TellerHelp, TellerPrice } from '@rotp/randomizer';
import type { PathFinder } from '@app/path-guide';

type TellerVoice = Pick<ReceiptTextSources, 'foreignItemOf' | 'shownPlayerOf' | 'voice'>;

interface TellerSpot {
  check: CheckId;
  isOpen: boolean;
  isMajor: boolean;
}

interface FoundWay {
  spot: TellerSpot;
  screens: number;
}

interface PickedSpots {
  told: TellerSpot | null;
  way: TellerSpot | null;
}

interface TellerEntry {
  help: TellerHelp;
  price: TellerPrice;
  amount: number;
  spot: TellerSpot | null;
}

type VisitPhase = 'menu' | 'told' | 'broke';

interface TellerVisit {
  teller: Teller;
  entries: readonly TellerEntry[];
  page: number;
  phase: VisitPhase;
  lines: number[];
}

interface TellerRound {
  placement: Placement;
  plan: SeedTellers;
  voice: TellerVoice;
  finder: PathFinder;
  stop: () => void;
}

interface TellersState {
  round: TellerRound | null;
  visit: TellerVisit | null;
}

export type { FoundWay, PickedSpots, TellerEntry, TellerRound, TellerSpot, TellersState, TellerVisit, TellerVoice };
