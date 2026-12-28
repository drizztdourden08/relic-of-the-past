/* @layer renderer-app @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { logLobbyJoinRefused } from '@app/game/event-log';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';

const refuseLobbyJoin = (why: Text, code?: string): null => {
  const line = textOf(why);
  log.app(`--lobby-join refused: ${line}`, 'error');
  logLobbyJoinRefused(line, code);
  return null;
};

export { refuseLobbyJoin };
