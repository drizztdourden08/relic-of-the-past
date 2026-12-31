/* @layer renderer-components @kind logic */
import type { useT } from '@drizztdourden08/brock-react';
import type { PathShutProps } from '../PathRibbon.type';

const shutText = (t: ReturnType<typeof useT>, { news, tricks, place, hiddenBy, tellsHow }: PathShutProps): string => {
  if (news === 'not-yet' && tricks !== '') return t('path:news.needs-trick', { tricks });
  if (news === 'small-key' || news === 'big-key') return t(`path:news.${news}`, { place });
  if (news === 'hidden' && tellsHow && hiddenBy !== null && hiddenBy !== 'some') return t(`path:news.hidden.${hiddenBy}`);
  return t(`path:news.${news}`);
};

export { shutText };
