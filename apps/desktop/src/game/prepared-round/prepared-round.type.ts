/* @layer bridge-wasm @kind types */
import type { ManualSavePlace, ManualSaveRefusal } from '../save-studio-build';
import type { HideRules } from '@rotp/play-modes';

type RoundWorldRules = Pick<HideRules, 'enemies' | 'flyInBothWorlds' | 'items'>;

interface PreparedRound {
  playerName: string;
  place: ManualSavePlace;
  rules: RoundWorldRules;
}

interface HeldRound {
  before: ArrayBuffer | null;
  state: ArrayBuffer | null;
}

type RoundRefusal =
  | 'no-game'
  | 'round-running'
  | 'seed-in-play'
  | 'vanilla-safe'
  | 'timed-run'
  | 'bad-name'
  | 'state-refused';

type BuiltRound = { ok: true; bytes: ArrayBuffer } | { ok: false; failure: RoundRefusal } | ManualSaveRefusal;

type RoundStart = { ok: true } | { ok: false; failure: RoundRefusal } | ManualSaveRefusal;

export type { BuiltRound, HeldRound, PreparedRound, RoundRefusal, RoundStart, RoundWorldRules };
