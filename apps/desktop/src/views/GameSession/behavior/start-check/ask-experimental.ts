/* @layer renderer-appshell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { confirmAction } from '@drizztdourden08/brock-react';

const askExperimental = (name: string): Promise<boolean> => confirmAction({
  title: msg('views-game-session:needsExperimental.title'),
  message: msg('views-game-session:needsExperimental.message', { name }),
  confirmLabel: msg('views-game-session:needsExperimental.confirm'),
});

export { askExperimental };
