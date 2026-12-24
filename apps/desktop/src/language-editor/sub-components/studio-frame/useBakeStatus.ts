/* @layer renderer-components @kind hook */
import { useT } from '@drizztdourden08/brock-react';
import { nameProblemText } from '../../behavior/names';
import type { BakeStatus, StudioStatusProps } from './studio-frame.type';

const useBakeStatus = (check: StudioStatusProps['check'], nameIssues: StudioStatusProps['nameIssues']): BakeStatus => {
  const t = useT();
  const [first] = nameIssues;

  if (first) {
    return {
      tone: 'danger',
      text: t('language-names:blocked', { name: first.label, reason: nameProblemText(t, first) }),
    };
  }
  if (check.blocking > 0) return { tone: 'warning', text: t('language-editor:bake.problems', { count: check.blocking }) };
  return { tone: 'success', text: t('language-editor:bake.ready') };
};

export { useBakeStatus };
