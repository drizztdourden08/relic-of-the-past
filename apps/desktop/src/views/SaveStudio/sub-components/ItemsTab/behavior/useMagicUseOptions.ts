/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import type { SegmentOption } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';

/** What a spell costs: the whole price, half of it or a quarter, by the byte the game stores (0, 1, 2). */
const useMagicUseOptions = (): SegmentOption[] => {
  const t = useT();
  return useMemo(() => [
    { value: '0', label: t('save-fields:choice.magic-normal') },
    { value: '1', label: t('views-cheats:magic.half') },
    { value: '2', label: t('views-cheats:magic.quarter') },
  ], [t]);
};

export { useMagicUseOptions };
