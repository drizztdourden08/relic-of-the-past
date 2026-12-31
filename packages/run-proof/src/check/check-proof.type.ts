/* @layer shared-run @kind types */
import type { ProofLog, ProofLogHead } from '../log/proof-log.type';
import type { NamedMods } from '../log/proof-mods.type';
import type { RaceSetupCalls } from '../setup/race-setup-calls.type';
import type { ReplayInput } from './replay-part.type';

interface CheckInput extends Pick<ReplayInput, 'makeCore' | 'assets' | 'rest' | 'openMods'> {
  log: ProofLog;
  here: Pick<ProofLogHead, 'race' | 'core' | 'assets'>;
  setups: readonly (RaceSetupCalls | null)[];
  now: () => number;
  mods?: NamedMods;
}

export type { CheckInput };
