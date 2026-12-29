/* @layer packages @kind logic */
import { PLAY_PROTOCOL_VERSION, signedTextOf, validateMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayClientMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { SignedMessage, StandInCtx } from './stand-in.type';

const send = (ctx: StandInCtx, message: PlayClientMessage): boolean => {
  if (ctx.wire === null || validateMessage('c2s', message, PLAY_PROTOCOL_VERSION).length > 0) return false;
  ctx.wire.send(JSON.stringify(message));
  return true;
};

const sendSigned = (ctx: StandInCtx, message: SignedMessage): boolean => {
  const { identity } = ctx.deps;
  const { nonce } = ctx;
  if (ctx.state.status !== 'joined') return false;
  if (identity === undefined || nonce === null) return send(ctx, message);
  ctx.counter += 1;
  const body: SignedMessage = { ...message, counter: ctx.counter };
  ctx.tail = ctx.tail.then(async () => {
    send(ctx, { ...body, sig: await identity.sign(signedTextOf(body, nonce)) });
  }).catch(() => undefined);
  return true;
};

export { send, sendSigned };
