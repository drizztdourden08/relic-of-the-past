/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import { fitJapaneseSet, fitSet, languageFamily } from '@rotp/languages';
import type { FitResult, LanguageSet } from '@rotp/languages';
import { FIT_DEBOUNCE_MS, NO_FITS } from './names.constants';
import type { SetIssues, SetIssuesParams } from './names.type';

const isBlocking = (fit: FitResult): boolean => fit.status === 'too-long' || fit.status === 'bad-glyph';

const fitsOf = (
  set: LanguageSet, { names, metrics, terms }: Pick<SetIssuesParams, 'names' | 'metrics' | 'terms'>,
): FitResult[] => {
  const { index, rules } = names;
  if (languageFamily(set.base) === 'ja') return fitJapaneseSet(set, { index, rules });
  return metrics ? fitSet(set, { index, rules, metrics, glossary: terms }) : NO_FITS;
};

const useSetIssues = (params: SetIssuesParams): SetIssues => {
  const { set, names, metrics, terms, issues, nameIssues } = params;
  const [fits, setFits] = useState<FitResult[]>(NO_FITS);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!set) {
      setFits(NO_FITS);
      setPending(false);
      return undefined;
    }
    setPending(true);
    const timer = setTimeout(() => {
      setFits(fitsOf(set, { names, metrics, terms }).filter((fit) => fit.status !== 'fits'));
      setPending(false);
    }, FIT_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [set, names, metrics, terms]);

  const problems = useMemo(
    () => new Set([...fits.filter(isBlocking).flatMap((fit) => fit.names), ...nameIssues.map((one) => one.key)]),
    [fits, nameIssues],
  );

  const blocking = useMemo(() => {
    const invalid = Object.values(issues).filter((entry) => entry.length > 0).length;
    return invalid + nameIssues.length + fits.filter(isBlocking).length;
  }, [issues, fits, nameIssues]);

  return { fits, problems, pending, blocking };
};

export { useSetIssues };
