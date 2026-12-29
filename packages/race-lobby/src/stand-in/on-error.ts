/* @layer packages @kind logic */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { emit } from './emit';
import type { StandInCtx } from './stand-in.type';

const onError = (ctx: StandInCtx, { code, message, fatal }: Extract<PlayServerMessage, { type: 'error' }>): void => {
  if (fatal) emit(ctx, { status: 'ended', end: 'refused', failure: { code, message, forgetToken: false } });
  else emit(ctx, { problem: { code, message } });
};

export { onError };
