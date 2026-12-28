/* @layer renderer-appshell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { confirmAction } from '@drizztdourden08/brock-react';

const askStopAndSwitch = (running: string, next: string): Promise<boolean> => confirmAction({
  title: msg('views-game-session:switchProfile.title'),
  message: msg('views-game-session:switchProfile.message', { running, next }),
  confirmLabel: msg('views-game-session:switchProfile.confirm'),
});

export { askStopAndSwitch };
