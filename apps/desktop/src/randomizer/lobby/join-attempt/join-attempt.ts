/* @layer renderer-app @kind logic */
import { LocalizedError } from '@app/storage/localized-error';
import { JOIN_CANCELLED_CODE, JOIN_CANCELLED_MESSAGE } from './join-attempt.constants';
import type { JoinOutcome, StartJoin } from './join-attempt.type';

let current = new AbortController();

const cancel = (): void => current.abort();

const run = async (join: StartJoin): Promise<JoinOutcome> => {
  current = new AbortController();
  const joined = await join(current.signal);
  if (!joined.ok && joined.code === JOIN_CANCELLED_CODE) throw new LocalizedError(JOIN_CANCELLED_MESSAGE);
  return joined;
};

const joinAttempt = { cancel, run };

export { joinAttempt };
