/* @layer renderer-app @kind logic */
import type { JoinOutcome } from './join-attempt.type';

const leaveIfJoined = (late: JoinOutcome): void => {
  if (late.ok) late.session.leave();
};

const leaveLateLobby = (pending: Promise<JoinOutcome>): void => {
  void pending.then(leaveIfJoined, () => undefined);
};

export { leaveLateLobby };
