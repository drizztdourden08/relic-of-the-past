/* @layer shared-game @kind logic */
import { casingOf } from './casing-of';
import { classifyMatch } from './classify-match';
import type { NameMatch } from './convert.type';
import { isNameForm } from './is-name-form';
import type { MatchInput } from './scan-text.type';
import { endingAt, startsWord } from './words';

const matchAt = ({ site, run, at, phrase, habits, claims }: MatchInput): NameMatch | null => {
  const end = at + phrase.text.length;
  const ending = startsWord(run, at, habits) ? endingAt(run, end, habits) : null;
  if (ending === null || !isNameForm({ run, at, phrase }, habits)) return null;

  const to = end + ending.length;
  const overlapping = claims.filter((claim) => at < claim.to && claim.from < to);
  if (overlapping.some((claim) => claim.from !== at || claim.to !== to)) return null;
  claims.push({ from: at, to, key: phrase.key });

  const text = run.slice(at, end);
  const casing = casingOf(text, phrase.text);
  const shared = overlapping.some((claim) => claim.key !== phrase.key);
  return {
    id: `${site.entryId}:${site.tokenIndex}:${at}:${phrase.key}`,
    ...site,
    at,
    text,
    key: phrase.key,
    form: phrase.form,
    ...(casing ? { casing } : {}),
    ...classifyMatch({ run, at, phrase, habits, shared, ending }),
  };
};

export { matchAt };
