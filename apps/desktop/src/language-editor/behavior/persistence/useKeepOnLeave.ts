/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { pendingSets } from './pending-sets';

const useKeepOnLeave = (flush: () => void): void => {
  useEffect(() => {
    const keep = () => pendingSets.keepAll();
    const leave = () => { keep(); flush(); };
    window.addEventListener('beforeunload', keep);
    window.addEventListener('pagehide', leave);
    document.addEventListener('visibilitychange', keep);
    return () => {
      window.removeEventListener('beforeunload', keep);
      window.removeEventListener('pagehide', leave);
      document.removeEventListener('visibilitychange', keep);
      leave();
    };
  }, [flush]);
};

export { useKeepOnLeave };
