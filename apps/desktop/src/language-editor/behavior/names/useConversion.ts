/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { MENU_FORM, applyConversion, nameCatalog, planConversion } from '@rotp/languages';
import type { ConversionPlan, MatchReason } from '@rotp/languages';
import type { ConversionFilter } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';
import { conversionRowsOf } from './conversion-rows';
import { CONVERSION_ROW_CAP } from './names.constants';
import type { ConversionOutcome, ConversionParams } from './names.type';

const CONVERT_REASON = 'convert';
const NO_CHOICES: Record<string, string> = {};

/*
 * Nothing is rewritten here until the user confirms, and a copy of the set is kept first.
 * A long plan is cut to the rows shown, so no use is converted unseen. The rest comes with the next run.
 */
const useConversion = (params: ConversionParams) => {
  const { set, names, snapshot } = params;
  const t = useT();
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

  const reasons = useMemo<Record<MatchReason, string>>(() => ({
    case: t('language-editor:convert.reason.case'),
    'inside-word': t('language-editor:convert.reason.inside-word'),
    inflected: t('language-editor:convert.reason.inflected'),
    'shared-word': t('language-editor:convert.reason.shared-word'),
    'split-by-break': t('language-editor:convert.reason.split-by-break'),
  }), [t]);

  const matching = useMemo(() => (plan?.matches ?? []).filter((match) => (
    filter === 'all' || match.confidence === filter
  )), [plan, filter]);

  const rows = useMemo(() => conversionRowsOf({
    matches: matching,
    dialogue: set?.dialogue ?? [],
    accept,
    forms,
    reasons,
    lineLabel: (id) => t('language-editor:names.line', { id }),
  }), [matching, set, accept, forms, reasons, t]);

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
