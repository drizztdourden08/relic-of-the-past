/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import { fitSet } from '@rotp/languages';
import type { FitResult } from '@rotp/languages';
import { FIT_DEBOUNCE_MS, NO_FITS } from './names.constants';
import type { SetIssues, SetIssuesParams } from './names.type';

const isBlocking = (fit: FitResult): boolean => fit.status === 'too-long' || fit.status === 'bad-glyph';

/* The whole-set fit runs after edits settle, never on each keystroke. */
const useSetIssues = (params: SetIssuesParams): SetIssues => {
  const { set, names, metrics, terms, issues } = params;
  const [fits, setFits] = useState<FitResult[]>(NO_FITS);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!set || !metrics) {
      setFits(NO_FITS);
      setPending(false);
      return undefined;
    }
    setPending(true);
    const timer = setTimeout(() => {
      const { index, rules } = names;
      setFits(fitSet(set, { index, rules, metrics, glossary: terms }).filter((fit) => fit.status !== 'fits'));
      setPending(false);
    }, FIT_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [set, names, metrics, terms]);

  const problems = useMemo(
    () => new Set(fits.filter(isBlocking).flatMap((fit) => fit.names)),
    [fits],
  );

  const blocking = useMemo(() => {
    const invalid = Object.values(issues).filter((entry) => entry.length > 0).length;
    return invalid + fits.filter(isBlocking).length;
  }, [issues, fits]);

  return { fits, problems, pending, blocking };
};

export { useSetIssues };
