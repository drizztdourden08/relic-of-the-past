/* @layer site-kit @kind logic */
import type { RunCardFacts } from '@rotp/run-record';
import type { RunCardFact } from '../RunCard';
import type { RaceLineWords } from './race-lines.type';

const raceLines = ({ race, build }: RunCardFacts, words: RaceLineWords): RunCardFact[] => [
  ...(race === null ? [] : [
    { label: words.raceCode, value: race.code },
    { label: words.raceRules, value: race.rulesKept ? words.rulesKept : words.rulesBroken },
  ]),
  ...(build === null ? [] : [{ label: words.build, value: build }]),
];

export { raceLines };
