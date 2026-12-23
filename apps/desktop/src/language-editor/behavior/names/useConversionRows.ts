/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { MatchReason } from '@rotp/languages';
import { useT } from '@drizztdourden08/brock-react';
import { conversionRowsOf } from './conversion-rows';
import type { ConversionRowsSource } from './useConversionRows.type';

const useConversionRows = (source: ConversionRowsSource) => {
  const { plan, set, accept, forms, filter } = source;
  const t = useT();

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

  return useMemo(() => conversionRowsOf({
    matches: matching,
    dialogue: set?.dialogue ?? [],
    accept,
    forms,
    reasons,
    lineLabel: (id) => t('language-editor:names.line', { id }),
  }), [matching, set, accept, forms, reasons, t]);
};

export { useConversionRows };
