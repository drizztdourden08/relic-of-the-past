/* @layer shared-run @kind types */
import type { ProofPart } from '../log/proof-log.type';
import type { NamedMods, ProofModFile } from '../log/proof-mods.type';
import type { RaceSetupCalls } from '../setup/race-setup-calls.type';
import type { ReplayedPart } from './replay-part.type';

interface PlayedPart {
  part: ProofPart;
  index: number;
  played: ReplayedPart;
  savesBefore: Set<number>;
  setup: RaceSetupCalls | null;
  mods: NamedMods | null;
  modFilesBefore: readonly ProofModFile[];
}

export type { PlayedPart };
