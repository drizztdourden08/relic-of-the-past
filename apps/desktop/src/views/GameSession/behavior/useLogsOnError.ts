/* @layer renderer-appshell @kind hook */
import { useEffect } from 'react';
import { widgets } from '@drizztdourden08/brock-react';
import { subscribeGameState } from '@rotp/game-core';

const useLogsOnError = (): void => {
  useEffect(() => subscribeGameState((state) => {
    if (state.status === 'error') widgets.open('logs');
  }), []);
};

export { useLogsOnError };
