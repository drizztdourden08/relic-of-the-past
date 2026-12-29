/* @layer site-kit @kind logic */
import type { RunCardFacts } from '@rotp/run-record';
import type { RunCardFact } from '../RunCard';
import type { RaceLineWords } from './race-lines.type';

const raceLines = ({ race }: Pick<RunCardFacts, 'race'>, words: RaceLineWords): RunCardFact[] => {
  if (race === null) return [];
  return [
    { label: words.raceCode, value: race.code },
    { label: words.raceRules, value: race.rulesKept ? words.rulesKept : words.rulesBroken },
  ];
};

export { raceLines };
