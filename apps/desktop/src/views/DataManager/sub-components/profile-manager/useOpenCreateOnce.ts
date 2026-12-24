/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';

const useOpenCreateOnce = (wanted: boolean, start: () => void): void => {
  const opened = useRef(false);

  useEffect(() => {
    if (opened.current || !wanted) return;
    opened.current = true;
    start();
  }, [wanted, start]);
};

export { useOpenCreateOnce };
