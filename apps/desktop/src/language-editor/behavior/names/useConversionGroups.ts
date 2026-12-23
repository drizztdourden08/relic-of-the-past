/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { MatchReason } from '@rotp/languages';
import { useT } from '@drizztdourden08/brock-react';
import { conversionGroupsOf } from './conversion-groups';
import type { ConversionGroupsSource } from './useConversionGroups.type';

const useConversionGroups = (source: ConversionGroupsSource) => {
  const { plan, set, names, accept, forms, filter } = source;
  const t = useT();

  const reasons = useMemo<Record<MatchReason, string>>(() => ({
    case: t('language-editor:convert.reason.case'),
    inflected: t('language-editor:convert.reason.inflected'),
    'shared-word': t('language-editor:convert.reason.shared-word'),
    'split-by-break': t('language-editor:convert.reason.split-by-break'),
  }), [t]);

  const matches = useMemo(() => (plan?.matches ?? []).filter((match) => (
    filter === 'all' || match.confidence === filter
  )), [plan, filter]);

  return useMemo(() => conversionGroupsOf({
    names,
    matches,
    dialogue: set?.dialogue ?? [],
    accept,
    forms,
    reasons,
    lineLabel: (id) => t('language-editor:names.line', { id }),
  }), [names, matches, set, accept, forms, reasons, t]);
};

export { useConversionGroups };
