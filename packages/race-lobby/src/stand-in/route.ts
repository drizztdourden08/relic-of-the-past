/* @layer packages @kind logic */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { HANDLERS } from './handlers.constants';
import { readMessage } from './read-message';
import type { StandInCtx } from './stand-in.type';

const route = (ctx: StandInCtx, text: string): void => {
  const message = readMessage(text);
  if (message === null || ctx.state.status === 'ended') return;
  const handle = HANDLERS[message.type] as ((ctx: StandInCtx, message: PlayServerMessage) => void) | undefined;
  handle?.(ctx, message);
};

export { route };
