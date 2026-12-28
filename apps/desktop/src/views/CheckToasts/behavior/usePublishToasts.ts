/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import type { NoticeEntry } from '@drizztdourden08/brock-randomizer/archipelago';
import { useShownToastsStore } from '@app/stores/shown-toasts-store';
import type { CheckToastEntry } from '../CheckToasts.type';

const usePublishToasts = (checks: readonly CheckToastEntry[], notices: readonly NoticeEntry[]): void => {
  useEffect(() => useShownToastsStore.setState({ checks, notices }), [checks, notices]);
  useEffect(() => () => useShownToastsStore.setState({ checks: [], notices: [] }), []);
};

export { usePublishToasts };
