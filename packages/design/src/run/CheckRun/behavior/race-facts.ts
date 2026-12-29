/* @layer site-kit @kind logic */
import type { RunCardFacts } from '@rotp/run-record';
import type { CheckRunWords, RaceFact } from '../CheckRun.type';

const raceFacts = ({ race, build, status }: RunCardFacts, words: CheckRunWords): RaceFact[] => [
  ...(race === null ? [] : [
    { label: words.race, value: status === 'given-up' ? `${race.name} (${words.forfeited})` : race.name },
    { label: words.raceCode, value: race.code },
    { label: words.raceRules, value: race.rulesKept ? words.rulesKept : words.rulesBroken },
  ]),
  ...(build === null ? [] : [{ label: words.build, value: build }]),
];

export { raceFacts };
