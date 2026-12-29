/* @layer packages @kind logic */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { send } from './send';
import type { StandInCtx } from './stand-in.type';

const onChallenge = (ctx: StandInCtx, challenge: Extract<PlayServerMessage, { type: 'build.challenge' }>): void => {
  void ctx.deps.answerBuild?.(challenge).then((answer) => {
    if (challenge.method !== 'ranges' || !('hash' in answer)) return;
    ctx.seq += 1;
    send(ctx, { type: 'build.answer', seq: ctx.seq, re: challenge.id, method: 'ranges', hash: answer.hash });
  }).catch(() => undefined);
};

export { onChallenge };
