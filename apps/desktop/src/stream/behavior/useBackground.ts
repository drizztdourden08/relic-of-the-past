/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { BACKGROUND_VARIABLE, TRANSPARENT } from '../stream.constants';
import type { RouteOptions } from '../stream.type';

const useBackground = ({ bg }: RouteOptions): void => {
  useEffect(() => {
    const color = typeof bg === 'string' && CSS.supports('color', bg) ? bg : TRANSPARENT;
    document.documentElement.style.setProperty(BACKGROUND_VARIABLE, color);
  }, [bg]);
};

export { useBackground };
