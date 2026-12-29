/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Text } from '@drizztdourden08/tessera/primitives';
import type { PathPriceProps } from '../behavior/tracker-path.type';

const PathPrice = ({ path, checkId }: PathPriceProps) => {
  const t = useT();
  const price = path?.prices[checkId];
  return price === undefined ? null : <Text variant="caption" className="tracker-check__type">{t('path:price', { price })}</Text>;
};

export { PathPrice };
