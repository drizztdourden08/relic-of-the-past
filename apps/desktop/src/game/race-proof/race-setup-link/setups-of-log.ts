/* @layer renderer-lib @kind logic */
import type { ProofLog, RaceSetupCalls } from '@rotp/run-proof';
import { canonicalJson } from '@rotp/run-record';
import { log } from '@app/log-bus';
import type { SetupJob } from '@app/race-setup/race-setup.type';
import { askRaceSetup } from './ask-race-setup';

const setupOrNull = async (job: SetupJob): Promise<RaceSetupCalls | null> => {
  try {
    return await askRaceSetup(job);
  } catch (error) {
    log.app(`[Race] The setup of the race could not be built again: ${error instanceof Error ? error.message : String(error)}`, 'warn');
    return null;
  }
};

const setupsOfLog = async ({ parts }: ProofLog, job: Omit<SetupJob, 'kind' | 'own'>): Promise<(RaceSetupCalls | null)[]> => {
  const known = new Map<string, RaceSetupCalls | null>();
  for (const { own } of parts) {
    const key = canonicalJson(own);
    if (!known.has(key)) known.set(key, await setupOrNull({ ...job, kind: 'job', own }));
  }
  return parts.map(({ own }) => known.get(canonicalJson(own)) ?? null);
};

export { setupsOfLog };
