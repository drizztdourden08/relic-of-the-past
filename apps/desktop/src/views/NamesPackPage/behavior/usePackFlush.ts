/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { FlushState } from '../NamesPackPage.type';
import { flushPack } from './flush-pack';

const usePackFlush = (state: FlushState): void => {
  const latest = useRef(state);

  useEffect(() => { latest.current = state; });
  useEffect(() => () => { flushPack(latest.current).catch(() => undefined); }, []);
};

export { usePackFlush };
