/* @layer renderer-app @kind logic */
import type { DeliveryAction, PlanEntry } from '@rotp/randomizer';
import type { ArmedSeed } from '@drizztdourden08/brock-randomizer/session';
import { followMissingItems } from '@app/game/missing-items';
import { reportLocalCheck } from '@app/game/randomizer-client/local-check-report';
import { followSaveSwaps } from '@app/game/randomizer-client/saved-locations';
import type { ArmedParts } from './armed-seed-of.type';
import { pollEntriesOfPlan } from './poll-entries-of-plan';

const armedSeedOf = ({ plan, pollEntries, messageIdOf, receiptTexts }: ArmedParts): ArmedSeed<DeliveryAction> => {
  const byLocation = new Map<string, PlanEntry>();
  for (const entry of plan.entries) byLocation.set(entry.location, entry);
  const stopFollowing = followSaveSwaps();
  const stopReturning = followMissingItems(plan);
  return {
    polled: pollEntriesOfPlan(pollEntries),
    counts: { ...plan.counts },
    onCheck: (key) => reportLocalCheck(key, byLocation.get(key), messageIdOf),
    stop: () => {
      stopFollowing();
      stopReturning();
      receiptTexts.stop();
      byLocation.clear();
    },
  };
};

export { armedSeedOf };
