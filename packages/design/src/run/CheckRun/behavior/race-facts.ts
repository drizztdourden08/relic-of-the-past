/* @layer site-kit @kind logic */
import type { RunCardFacts } from '@rotp/run-record';
import { raceLines } from '../../race-lines';
import type { CheckRunWords, RaceFact } from '../CheckRun.type';

const raceFacts = (facts: RunCardFacts, words: CheckRunWords): RaceFact[] => {
  const { race, status } = facts;
  const lines = raceLines(facts, words);
  if (race === null) return lines;
  return [{ label: words.race, value: status === 'given-up' ? `${race.name} (${words.forfeited})` : race.name }, ...lines];
};

export { raceFacts };
