/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { MENU_FORM, applyConversion, nameCatalog, planConversion } from '@rotp/languages';
import type { ConversionPlan } from '@rotp/languages';
import type { ConversionFilter } from '@rotp/design/packs';
import { CONVERT_REASON, NO_CHOICES } from './conversion.constants';
import { CONVERSION_ROW_CAP } from './names.constants';
import type { ConversionOutcome, ConversionParams } from './names.type';
import { useConversionRows } from './useConversionRows';

const useConversion = (params: ConversionParams) => {
  const { set, names, snapshot } = params;
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState<ConversionPlan | null>(null);
  const [accept, setAccept] = useState<Record<string, boolean>>({});
  const [forms, setForms] = useState<Record<string, string>>(NO_CHOICES);
  const [filter, setFilter] = useState<ConversionFilter>('all');
  const [outcome, setOutcome] = useState<ConversionOutcome | null>(null);
  const [left, setLeft] = useState(0);

  useEffect(() => {
    if (!open || !set || plan !== null) return undefined;
    const timer = setTimeout(() => {
      const next = planConversion(set, nameCatalog.all());
      const shown = next.matches.slice(0, CONVERSION_ROW_CAP);
      setPlan({ ...next, matches: shown });
      setLeft(next.matches.length - shown.length);
      setAccept(Object.fromEntries(shown.map((match) => [match.id, next.accept[match.id] === true])));
      setForms(NO_CHOICES);
    }, 0);
    return () => clearTimeout(timer);
  }, [open, set, plan]);

  const start = useCallback(() => { setPlan(null); setOutcome(null); setOpen(true); }, []);
  const close = useCallback(() => setOpen(false), []);
  const setAccepted = useCallback((id: string, accepted: boolean) => {
    setAccept((current) => ({ ...current, [id]: accepted }));
  }, []);
  const setFormOf = useCallback((id: string, form: string) => {
    setForms((current) => ({ ...current, [id]: form }));
  }, []);

  const rows = useConversionRows({ plan, set, accept, forms, filter });

  const formOptions = useMemo(
    () => names.rules.forms.filter((spec) => spec.id !== MENU_FORM).map((spec) => ({ value: spec.id, label: spec.label })),
    [names],
  );
  const chosen = useMemo(() => Object.values(accept).filter(Boolean).length, [accept]);

  const { change } = snapshot;
  const confirm = useCallback(async () => {
    if (!plan || !set) return;
    const matches = plan.matches.map((match) => ({ ...match, form: forms[match.id] ?? match.form }));
    const result = applyConversion(set, { ...plan, matches, accept });
    const done = await change(CONVERT_REASON, () => result.set);
    if (done) setOutcome({ applied: result.applied.length, skipped: result.skipped.length });
    setOpen(false);
  }, [plan, set, forms, accept, change]);

  return {
    open, scanning: open && plan === null, rows, hidden: left,
    filter, formOptions, chosen, outcome,
    start, close, confirm, setFilter, setAccepted, setFormOf,
  };
};

export { useConversion };
