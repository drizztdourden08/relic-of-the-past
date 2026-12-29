/* @layer packages @kind logic */
import type { RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceHostTools, RaceReports } from '../port/race-session.type';
import { sendSigned } from './send';
import type { SignedMessage, StandInCtx } from './stand-in.type';

type Fields = RaceReport extends infer R ? R extends RaceReport ? Omit<R, 'type' | 'at' | 'counter' | 'sig' | 'seq'> : never : never;

const serverNow = (ctx: StandInCtx): number => Math.round(Date.now() + (ctx.state.clock?.offset ?? 0));

const report = (ctx: StandInCtx, fields: Fields): boolean =>
  sendSigned(ctx, { type: 'race.report', at: serverNow(ctx), ...fields } as RaceReport);

const asHost = (ctx: StandInCtx, message: SignedMessage): boolean => ctx.state.isHost && sendSigned(ctx, message);

const reportsOf = (ctx: StandInCtx): RaceReports => ({
  started: () => report(ctx, { kind: 'started' }),
  progress: (progress) => report(ctx, { kind: 'progress', progress }),
  paused: (paused) => report(ctx, { kind: 'paused', paused }),
  finished: ({ timeMs, runHash }) => report(ctx, { kind: 'finished', timeMs: Math.round(timeMs), runHash }),
  forfeit: () => report(ctx, { kind: 'forfeit' }),
});

const hostToolsOf = (ctx: StandInCtx): RaceHostTools => ({
  begin: (options) => asHost(ctx, { type: 'race.begin', ...options }),
  cancel: () => asHost(ctx, { type: 'race.cancel' }),
  end: () => asHost(ctx, { type: 'race.end' }),
  allowLate: (allow) => asHost(ctx, { type: 'race.late', allow }),
  removeMember: (member, reason) => asHost(ctx, { type: 'member.remove', member, ...(reason === undefined ? {} : { reason }) }),
});

export { hostToolsOf, report, reportsOf };
