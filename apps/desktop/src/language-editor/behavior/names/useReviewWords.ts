/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { ConversionTableWords, FitReportWords } from '@rotp/design/packs';
import { useT } from '@drizztdourden08/brock-react';

type ReviewWords = {
  conversion: ConversionTableWords;
  report: FitReportWords;
};

const useReviewWords = (): ReviewWords => {
  const t = useT();
  return useMemo<ReviewWords>(() => ({
    conversion: {
      use: t('language-editor:convert.col.use'),
      line: t('language-editor:convert.col.line'),
      text: t('language-editor:convert.col.text'),
      becomes: t('language-editor:convert.col.becomes'),
      why: t('language-editor:convert.col.why'),
      form: t('language-editor:convert.col.form'),
      empty: t('language-editor:convert.nothing'),
      sure: t('language-editor:convert.sure'),
      filterLabel: t('language-editor:convert.filter-label'),
      filters: {
        all: t('language-editor:convert.filter.all'),
        sure: t('language-editor:convert.filter.sure'),
        check: t('language-editor:convert.filter.check'),
      },
    },
    report: {
      where: t('language-editor:issues.where'),
      problem: t('language-editor:issues.problem'),
      names: t('language-editor:issues.names'),
      open: t('language-editor:issues.open'),
      empty: t('language-editor:issues.empty'),
    },
  }), [t]);
};

export { useReviewWords };
export type { ReviewWords };
