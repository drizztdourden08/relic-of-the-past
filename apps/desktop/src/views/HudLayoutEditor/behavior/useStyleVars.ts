/* @layer renderer-components @kind hook */
import { useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';

const useStyleVars = (vars: Readonly<Record<string, string>>): RefObject<HTMLElement | null> => {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    Object.entries(vars).forEach(([name, value]) => ref.current?.style.setProperty(name, value));
  }, [vars]);

  return ref;
};

export { useStyleVars };
