/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { NOTHING_SHOWN, useShownToastsStore } from '@app/stores/shown-toasts-store';
import type { ShownToastsStore } from '@app/stores/shown-toasts-store';

const usePublishToasts = ({ checks, notices, shown }: ShownToastsStore): void => {
  useEffect(() => useShownToastsStore.setState({ checks, notices, shown }), [checks, notices, shown]);
  useEffect(() => () => useShownToastsStore.setState(NOTHING_SHOWN), []);
};

export { usePublishToasts };
