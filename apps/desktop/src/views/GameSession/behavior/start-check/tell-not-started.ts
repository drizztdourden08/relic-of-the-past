/* @layer renderer-appshell @kind logic */
import { msg, type Text } from '@drizztdourden08/brock-core/i18n';
import { toast } from '@drizztdourden08/tessera/composites';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import { NOT_STARTED_TOAST_ID } from './start-check.constants';

const tellNotStarted = (why: Text): void => {
  const reason = textOf(why);
  log.error(`The game did not start: ${reason}`);
  toast({ id: NOT_STARTED_TOAST_ID, message: textOf(msg('views-game-session:notStarted.message', { reason })), variant: 'danger', duration: 0 });
};

export { tellNotStarted };
