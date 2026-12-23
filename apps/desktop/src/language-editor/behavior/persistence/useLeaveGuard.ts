/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { useUnkeptStore } from '../kept-text';
import { pendingSets } from './pending-sets';

const useLeaveGuard = (): void => {
  useEffect(() => {
    const ask = (event: BeforeUnloadEvent) => {
      pendingSets.keepAll();
      if (useUnkeptStore.getState().keys.length > 0) event.preventDefault();
    };
    window.addEventListener('beforeunload', ask);
    return () => window.removeEventListener('beforeunload', ask);
  }, []);
};

export { useLeaveGuard };
