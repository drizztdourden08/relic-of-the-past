/* @layer shared-game @kind logic */
import { casingOf } from './casing-of';
import { classifyMatch } from './classify-match';
import { INFLECTED_FORM_PREFIX } from './convert.constants';
import type { NameMatch } from './convert.type';
import { foundAt } from './found-at';
import type { MatchInput } from './scan-text.type';

const matchAt = ({ site, run, at, phrase, claims }: MatchInput): NameMatch | null => {
  const end = at + phrase.text.length;
  const overlapping = claims.filter((claim) => at < claim.to && claim.from < end);
  const sameSpan = overlapping.every((claim) => claim.from === at && claim.to === end);
  if (!sameSpan || overlapping.some((claim) => claim.key === phrase.key)) return null;

  const { found, inflection } = foundAt(run, at, phrase.text);
  const inflected = inflection !== null;
  const verdict = classifyMatch({ run, at, phrase, shared: overlapping.length > 0, inflected });
  const casing = inflected ? undefined : casingOf(found, phrase.text);
  if (verdict.confidence === 'sure' || inflected) claims.push({ from: at, to: at + found.length, key: phrase.key });

  return {
    id: `${site.entryId}:${site.tokenIndex}:${at}:${phrase.key}`,
    ...site,
    at,
    text: found,
    key: phrase.key,
    form: inflection === null ? phrase.form : `${INFLECTED_FORM_PREFIX}${inflection.toLowerCase()}`,
    ...(casing ? { casing } : {}),
    ...verdict,
  };
};

export { matchAt };
