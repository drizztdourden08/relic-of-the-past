/* @layer packages @kind logic */
import { identityTextOf } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { beginUpload } from './carry-setup';
import { emit } from './emit';
import { startPings } from './keep-clock';
import { send } from './send';
import type { StandInCtx } from './stand-in.type';

const proveIdentity = (ctx: StandInCtx, nonce: string, member: string): void => {
  const { identity } = ctx.deps;
  if (identity === undefined) return;
  ctx.nonce = nonce;
  ctx.tail = ctx.tail.then(async () => {
    ctx.seq += 1;
    send(ctx, { type: 'identity.proof', seq: ctx.seq, signature: await identity.sign(identityTextOf(nonce, member)) });
  }).catch(() => undefined);
};

const onWelcome = (ctx: StandInCtx, message: Extract<PlayServerMessage, { type: 'welcome' }>): void => {
  const { lobby, member, identity, need, limits } = message;
  ctx.chunkBytes = limits.chunkBytes;
  if (identity !== undefined) proveIdentity(ctx, identity.nonce, member.id);
  emit(ctx, {
    status: 'joined', token: member.token, memberId: member.id, isHost: member.host, lobby: { id: lobby.id, name: lobby.name }, phase: lobby.phase,
  });
  beginUpload(ctx, need);
  startPings(ctx);
};

export { onWelcome };
