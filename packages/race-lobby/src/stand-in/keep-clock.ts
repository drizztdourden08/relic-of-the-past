/* @layer packages @kind logic */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceLobbyState } from '../port/race-session.type';
import { emit } from './emit';
import { send } from './send';
import { PING_COUNT, PING_GAP_MS } from './stand-in.constants';
import type { StandInCtx } from './stand-in.type';

const startPings = (ctx: StandInCtx): void => {
  for (let index = 0; index < PING_COUNT; index += 1) {
    setTimeout(() => {
      ctx.seq += 1;
      send(ctx, { type: 'time.ping', seq: ctx.seq, sent: Date.now() });
    }, index * PING_GAP_MS);
  }
};

const localStart = (at: number, clock: RaceLobbyState['clock']): number => at - (clock?.offset ?? 0);

const onPong = (ctx: StandInCtx, { sent, server }: Extract<PlayServerMessage, { type: 'time.pong' }>): void => {
  const roundTrip = Date.now() - sent;
  if (roundTrip >= ctx.bestTrip) return;
  ctx.bestTrip = roundTrip;
  const clock = { offset: server - (sent + roundTrip / 2), roundTrip };
  const { start } = ctx.state;
  emit(ctx, { clock, start: start === null ? null : { ...start, localAt: localStart(start.at, clock) } });
};

export { localStart, onPong, startPings };
