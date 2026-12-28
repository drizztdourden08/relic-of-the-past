/* @layer renderer-widgets @kind hook */
import { useEffect, useState } from 'react';
import type { RunView } from '@rotp/run-record';
import { readRunView } from '@app/game/run';
import { RUN_VIEW_TICK_MS } from '../TimerWidget.constants';

const useRunView = (): RunView => {
  const [view, setView] = useState(readRunView);

  useEffect(() => {
    const timer = setInterval(() => setView(readRunView()), RUN_VIEW_TICK_MS);
    return () => clearInterval(timer);
  }, []);

  return view;
};

export { useRunView };
