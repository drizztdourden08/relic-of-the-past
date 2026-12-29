/* @layer renderer-widgets @kind hook */
import { useMemo } from 'react';
import type { DirectionNames } from '@drizztdourden08/brock-input/renderer';
import { useT } from '@drizztdourden08/brock-react';

const usePadDirectionNames = (): DirectionNames => {
  const t = useT();
  return useMemo(() => ({
    up: t('input:overlay.direction.up'),
    right: t('input:overlay.direction.right'),
    down: t('input:overlay.direction.down'),
    left: t('input:overlay.direction.left'),
  }), [t]);
};

export { usePadDirectionNames };
