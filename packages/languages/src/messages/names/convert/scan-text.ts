/* @layer shared-game @kind logic */
import type { RefCasing } from '../../types';
import { scanRun } from '../../variables/scan-run';
import type { Span } from '../../variables/types';
import { applyCasing } from '../resolve/apply-casing';
import { classifyMatch } from './classify-match';
import { INFLECTED_FORM_PREFIX } from './convert.constants';
import type { NameMatch, SearchPhrase } from './convert.type';
import { endsWord, startsWord, suffixAfter } from './word-edges';

type Claim = Span & { key: string };

type Site = { entryId: number; tokenIndex: number };

const casingOf = (found: string, phrase: string): RefCasing | undefined => {
  if (found === phrase) return undefined;
  if (found === applyCasing(phrase, 'title')) return 'title';
  return found === applyCasing(phrase, 'upper') ? 'upper' : undefined;
};

const matchAt = (site: Site, run: string, at: number, phrase: SearchPhrase, claims: Claim[]): NameMatch | null => {
  const end = at + phrase.text.length;
  const overlapping = claims.filter((claim) => at < claim.to && claim.from < end);
  const sameSpan = overlapping.every((claim) => claim.from === at && claim.to === end);
  if (!sameSpan || overlapping.some((claim) => claim.key === phrase.key)) return null;

  const suffix = startsWord(run, at) && !endsWord(run, end) ? suffixAfter(run, end) : null;
  const found = run.slice(at, end + (suffix?.length ?? 0));
  const exact = run.slice(at, end) === phrase.text;
  const inflected = suffix !== null && exact;
  const verdict = classifyMatch({ run, at, phrase, shared: overlapping.length > 0, inflected });
  const casing = inflected ? undefined : casingOf(found, phrase.text);
  if (verdict.confidence === 'sure' || inflected) claims.push({ from: at, to: at + found.length, key: phrase.key });

  return {
    id: `${site.entryId}:${site.tokenIndex}:${at}:${phrase.key}`,
    ...site,
    at,
    text: found,
    key: phrase.key,
    form: inflected ? `${INFLECTED_FORM_PREFIX}${(suffix ?? '').toLowerCase()}` : phrase.form,
    ...(casing ? { casing } : {}),
    ...verdict,
  };
};

const scanText = (site: Site, run: string, phrases: SearchPhrase[]): NameMatch[] => {
  const claims: Claim[] = [];
  const found: NameMatch[] = [];
  for (const phrase of phrases) {
    const { exact, caseMiss } = scanRun(run, phrase.text);
    for (const at of [...exact, ...caseMiss]) {
      const match = matchAt(site, run, at, phrase, claims);
      if (match) found.push(match);
    }
  }
  return found.sort((a, b) => a.at - b.at);
};

export { scanText };
export type { Site };
