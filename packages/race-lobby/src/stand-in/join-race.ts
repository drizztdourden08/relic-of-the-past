/* @layer packages @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { RACE_LOBBY_AT_START } from '../port/race-lobby-at-start.constants';
import type { RaceJoinConfig, RaceJoinDeps, RaceSession } from '../port/race-session.type';
import { emit } from './emit';
import { helloOf } from './hello-of';
import { route } from './route';
import { send } from './send';
import type { OpenWire, StandInCtx } from './stand-in.type';
import { hostToolsOf, report, reportsOf } from './tools-of';

const contextOf = (config: RaceJoinConfig, deps: RaceJoinDeps): StandInCtx => ({
  config, deps, wire: null, state: { ...RACE_LOBBY_AT_START, token: config.token ?? null }, listeners: new Set(), seq: 1, counter: 0, nonce: null,
  tail: Promise.resolve(), chunkBytes: 0, bestTrip: Number.POSITIVE_INFINITY, downloads: new Map(),
});

const lost = (ctx: StandInCtx): void => {
  if (ctx.state.status === 'ended') return;
  emit(ctx, { status: 'ended', failure: { code: 'connection-lost', message: msg('race-lobby:failure.connection-lost'), forgetToken: false } });
};

const stop = (ctx: StandInCtx, end: 'left' | 'closed'): void => {
  if (ctx.state.status !== 'ended') emit(ctx, { status: 'ended', end, forgetToken: end === 'left' });
  ctx.wire?.close();
};

const joinRace = (openWire: OpenWire) => (config: RaceJoinConfig, deps: RaceJoinDeps): RaceSession => {
  const ctx = contextOf(config, deps);
  ctx.wire = openWire(config.server, {
    onOpen: () => { send(ctx, helloOf(ctx)); },
    onText: (text) => route(ctx, text),
    onClose: () => lost(ctx),
  });
  return {
    get state() { return ctx.state; },
    subscribe: (listener) => {
      ctx.listeners.add(listener);
      return () => { ctx.listeners.delete(listener); };
    },
    setReady: (ready) => ctx.state.setupCheck.status === 'ok' && report(ctx, { kind: 'ready', ready }),
    report: reportsOf(ctx),
    host: hostToolsOf(ctx),
    leave: () => {
      send(ctx, { type: 'leave' });
      stop(ctx, 'left');
    },
    close: () => stop(ctx, 'closed'),
  };
};

export { joinRace };
