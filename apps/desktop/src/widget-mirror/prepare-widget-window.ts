/* @layer renderer-app @kind logic */
import { registerSessionFactory } from '@drizztdourden08/brock-randomizer/session';
import { registerWidgetGame } from './register-widget-game';
import { standInSession } from './stand-in-session';
import { MIRRORED_MODES } from './widget-mirror.constants';

const prepareWidgetWindow = (): void => {
  registerWidgetGame();
  for (const mode of MIRRORED_MODES) {
    registerSessionFactory({
      mode,
      placementBacked: true,
      gate: () => Promise.resolve(null),
      create: () => standInSession(mode, 'idle'),
    });
  }
};

export { prepareWidgetWindow };
