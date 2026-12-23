/* @layer shared-game @kind logic */
import { scanRun } from '../../variables/scan-run';
import type { NameMatch, NameSearch } from './convert.type';
import { matchAt } from './match-at';
import type { Claim, Site } from './scan-text.type';

const scanText = (site: Site, run: string, { phrases, habits }: NameSearch): NameMatch[] => {
  const claims: Claim[] = [];
  const found: NameMatch[] = [];
  for (const phrase of phrases) {
    const { exact, caseMiss } = scanRun(run, phrase.text);
    for (const at of [...exact, ...caseMiss]) {
      const match = matchAt({ site, run, at, phrase, habits, claims });
      if (match) found.push(match);
    }
  }
  return found.sort((a, b) => a.at - b.at);
};

export { scanText };
