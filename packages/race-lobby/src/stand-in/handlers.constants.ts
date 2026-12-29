/* @layer packages @kind constants */
import { onFileChunk, onFileDone, onUploadReady } from './carry-setup';
import { emit } from './emit';
import { localStart, onPong } from './keep-clock';
import { onChallenge } from './on-challenge';
import { onError } from './on-error';
import { onSetup } from './on-setup';
import { onWelcome } from './on-welcome';
import type { Handlers } from './stand-in.type';

const HANDLERS: Handlers = {
  welcome: onWelcome,
  'lobby.setup': onSetup,
  'lobby.state': (ctx, { phase, members, lateJoin }) =>
    emit(ctx, { phase, members, lateJoin: lateJoin ?? false, ...(phase === 'open' ? { start: null } : {}) }),
  'race.start': (ctx, { at, countdownMs, visibility }) =>
    emit(ctx, { start: { at, localAt: localStart(at, ctx.state.clock), countdownMs, visibility } }),
  'race.standings': (ctx, { rows }) => emit(ctx, { standings: rows }),
  'race.results': (ctx, results) => emit(ctx, { results }),
  'time.pong': onPong,
  'build.challenge': onChallenge,
  'upload.ready': onUploadReady,
  'file.chunk': onFileChunk,
  'file.done': onFileDone,
  admission: (ctx, { state }) => {
    if (state === 'removed') emit(ctx, { status: 'ended', end: 'removed', forgetToken: true });
  },
  error: onError,
};

export { HANDLERS };
