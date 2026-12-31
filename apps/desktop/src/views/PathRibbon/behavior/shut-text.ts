/* @layer renderer-components @kind logic */
import type { useT } from '@drizztdourden08/brock-react';
import { STEP_NAMES } from '../PathRibbon.constants';
import type { PathShutProps } from '../PathRibbon.type';

const shutText = (t: ReturnType<typeof useT>, { news, place, hiddenBy, step, tellsHow }: PathShutProps): string => {
  if (news === 'step') return step === null ? '' : t('path:news.step', { step: t(STEP_NAMES[step]) });
  if (news === 'small-key' || news === 'big-key') return t(`path:news.${news}`, { place });
  if (news === 'hidden' && tellsHow && hiddenBy !== null && hiddenBy !== 'some') return t(`path:news.hidden.${hiddenBy}`);
  return t(`path:news.${news}`);
};

export { shutText };
