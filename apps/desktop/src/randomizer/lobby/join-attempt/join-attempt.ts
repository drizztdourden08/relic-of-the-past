/* @layer renderer-app @kind logic */
import { LocalizedError } from '@app/storage/localized-error';
import { JOIN_CANCELLED_CODE, JOIN_CANCELLED_MESSAGE } from './join-attempt.constants';
import type { JoinOutcome, StartJoin } from './join-attempt.type';
import { leaveLateLobby } from './leave-late-lobby';
import { untilAborted } from './until-aborted';

let current = new AbortController();

const cancel = (): void => current.abort();

const isCancelled = (joined: JoinOutcome): boolean => !joined.ok && joined.code === JOIN_CANCELLED_CODE;

const run = async (join: StartJoin): Promise<JoinOutcome> => {
  const attempt = new AbortController();
  current = attempt;
  const pending = join(attempt.signal);
  const joined = await Promise.race([pending, untilAborted(attempt.signal)]);
  if (joined !== null && !attempt.signal.aborted && !isCancelled(joined)) return joined;
  leaveLateLobby(pending);
  throw new LocalizedError(JOIN_CANCELLED_MESSAGE);
};

const joinAttempt = { cancel, run };

export { joinAttempt };
