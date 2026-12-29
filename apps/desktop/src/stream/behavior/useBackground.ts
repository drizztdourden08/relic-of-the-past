/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { TRANSPARENT } from '../stream.constants';
import type { RouteOptions } from '../stream.type';

const useBackground = ({ bg }: RouteOptions): void => {
  useEffect(() => {
    const color = typeof bg === 'string' && bg !== TRANSPARENT ? `#${bg}` : TRANSPARENT;
    document.documentElement.style.setProperty('--stream-bg', color);
  }, [bg]);
};

export { useBackground };
