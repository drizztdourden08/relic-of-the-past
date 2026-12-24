/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { ReviewWords } from './review-words.type';

const useReviewWords = (): ReviewWords => {
  const t = useT();
  return useMemo<ReviewWords>(() => ({
    conversion: {
      list: t('language-editor:convert.title'),
      use: t('language-editor:convert.col.use'),
      form: t('language-editor:convert.col.form'),
      empty: t('language-editor:convert.nothing'),
      sure: t('language-editor:convert.sure'),
      filterLabel: t('language-editor:convert.filter-label'),
      filters: {
        all: t('language-editor:convert.filter.all'),
        sure: t('language-editor:convert.filter.sure'),
        check: t('language-editor:convert.filter.check'),
      },
      ticked: (ticked, total) => t('language-editor:convert.ticked', { ticked, total }),
      toCheck: (count) => t('language-editor:convert.to-check', { count }),
      useAll: (name) => t('language-editor:convert.use-all', { name }),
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
