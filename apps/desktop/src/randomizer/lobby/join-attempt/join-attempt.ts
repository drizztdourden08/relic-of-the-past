/* @layer renderer-app @kind logic */
import { LocalizedError } from '@app/storage/localized-error';
import { JOIN_CANCELLED_MESSAGE } from './join-attempt.constants';
import type { JoinOutcome, ReportJoin, StartJoin } from './join-attempt.type';

let current = new AbortController();

const cancel = (): void => current.abort();

const leaveLateJoin = async (joining: Promise<JoinOutcome>, signal: AbortSignal): Promise<void> => {
  const joined = await joining.catch(() => null);
  if (signal.aborted && joined?.ok) joined.session.leave();
};

const run = (join: StartJoin, report: ReportJoin): Promise<JoinOutcome> => {
  current = new AbortController();
  const { signal } = current;
  const joining = join((fraction) => { if (!signal.aborted) report(fraction); });
  const cancelled = new Promise<never>((_resolve, reject) => {
    signal.addEventListener('abort', () => reject(new LocalizedError(JOIN_CANCELLED_MESSAGE)), { once: true });
  });
  void leaveLateJoin(joining, signal);
  return Promise.race([joining, cancelled]);
};

const joinAttempt = { cancel, run };

export { joinAttempt };
