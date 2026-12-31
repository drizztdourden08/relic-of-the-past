/* @layer renderer-components @kind logic */
import type { useT } from '@drizztdourden08/brock-react';
import { STEP_NAMES } from '../PathRibbon.constants';
import type { PathShutProps } from '../PathRibbon.type';

type Say = ReturnType<typeof useT>;

const stepText = (t: Say, step: PathShutProps['step']): string => (step === null ? '' : t('path:news.step', { step: t(STEP_NAMES[step]) }));

const shutText = (t: Say, { news, tricks, place, hiddenBy, step, tellsHow }: PathShutProps): string => {
  if (news === 'not-yet' && tricks !== '') return t('path:news.needs-trick', { tricks });
  if (news === 'step') return stepText(t, step);
  if (news === 'small-key' || news === 'big-key') return t(`path:news.${news}`, { place });
  if (news === 'hidden' && tellsHow && hiddenBy !== null && hiddenBy !== 'some') return t(`path:news.hidden.${hiddenBy}`);
  return t(`path:news.${news}`);
};

export { shutText };
