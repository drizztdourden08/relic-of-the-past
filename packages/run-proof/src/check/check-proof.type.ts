/* @layer shared-run @kind types */
import type { ProofLog, ProofLogHead } from '../log/proof-log.type';
import type { RaceSetupCalls } from '../setup/race-setup-calls.type';
import type { ReplayInput } from './replay-part.type';

interface CheckInput extends Pick<ReplayInput, 'makeCore' | 'assets' | 'rest'> {
  log: ProofLog;
  here: Pick<ProofLogHead, 'race' | 'core' | 'assets'>;
  setups: readonly (RaceSetupCalls | null)[];
  now: () => number;
}

export type { CheckInput };
