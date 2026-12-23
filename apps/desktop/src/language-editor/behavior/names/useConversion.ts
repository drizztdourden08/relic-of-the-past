/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { MENU_FORM, applyConversion, nameCatalog, planConversion } from '@rotp/languages';
import type { ConversionPlan } from '@rotp/languages';
import type { ConversionFilter } from '@rotp/design/packs';
import { CONVERT_REASON, NO_CHOICES } from './conversion.constants';
import type { ConversionOutcome, ConversionParams } from './names.type';
import { useConversionGroups } from './useConversionGroups';

const useConversion = (params: ConversionParams) => {
  const { set, names, snapshot } = params;
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState<ConversionPlan | null>(null);
  const [accept, setAccept] = useState<Record<string, boolean>>({});
  const [forms, setForms] = useState<Record<string, string>>(NO_CHOICES);
  const [filter, setFilter] = useState<ConversionFilter>('all');
  const [outcome, setOutcome] = useState<ConversionOutcome | null>(null);

  useEffect(() => {
    if (!open || !set || plan !== null) return undefined;
    const timer = setTimeout(() => {
      const next = planConversion(set, nameCatalog.all());
      setPlan(next);
      setAccept(next.accept);
      setForms(NO_CHOICES);
    }, 0);
    return () => clearTimeout(timer);
  }, [open, set, plan]);

  const start = useCallback(() => {
    setPlan(null);
    setOutcome(null);
    setFilter('all');
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const setAccepted = useCallback((ids: readonly string[], accepted: boolean) => {
    setAccept((current) => ({ ...current, ...Object.fromEntries(ids.map((id) => [id, accepted])) }));
  }, []);
  const setFormOf = useCallback((id: string, form: string) => {
    setForms((current) => ({ ...current, [id]: form }));
  }, []);

  const groups = useConversionGroups({ plan, set, names, accept, forms, filter });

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
    open, scanning: open && plan === null, groups,
    filter, formOptions, chosen, outcome,
    start, close, confirm, setFilter, setAccepted, setFormOf,
  };
};

export { useConversion };
