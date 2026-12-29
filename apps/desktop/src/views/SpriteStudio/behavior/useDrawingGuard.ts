/* @layer renderer-hooks @kind hook */
import { useCallback, useEffect, useRef } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { guardLeaving } from '@app/studio';
import { askToLeave } from './ask-to-leave';
import type { OpenDrawing } from './open-drawing.type';

const useDrawingGuard = ({ name, dirty, save, hold }: OpenDrawing): void => {
  const t = useT();
  const latest = useRef(save);
  latest.current = save;

  const mayLeave = useCallback(() => askToLeave(t, { name, save: () => latest.current() }), [name, t]);

  useEffect(() => {
    if (!dirty) return undefined;
    hold(mayLeave);
    const release = guardLeaving(mayLeave);
    return () => {
      hold(null);
      release();
    };
  }, [dirty, hold, mayLeave]);
};

export { useDrawingGuard };
