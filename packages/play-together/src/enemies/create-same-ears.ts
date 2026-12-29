/* @layer shared-together @kind logic */
import { blockProof } from './block-proof';
import type { SameEarsSetup } from './create-same-ears.type';
import { createWholeReader } from './create-whole-reader';
import { GONE_FRAMES, KIND } from './enemies.constants';
import type { SameMessage } from './enemies.type';
import { sameMessage } from './same-message';
import { wholeMessage } from './whole-message';

const createSameEars = ({ core, own, partner, timeline, clock, wait, isFirst, send }: SameEarsSetup) => {
  const whole = createWholeReader();
  let isElder = isFirst;
  let isRunning = isFirst;
  let silent = 0;
  let differences = 0;

  const restart = (frame: number, block: Uint8Array): void => {
    own.forget();
    timeline.start(frame, block);
    isRunning = true;
    const player = core.player();
    for (let at = frame; player !== null && at < frame + wait; at += 1) own.keep(at, { player, blows: [] });
  };

  const check = ({ proofFrame, proof }: SameMessage): void => {
    const mine = timeline.before(proofFrame);
    if (mine === undefined || proofFrame === 0 || blockProof(mine) === proof) return;
    differences += 1;
    isRunning = isElder;
  };

  const hearSame = (message: SameMessage): void => {
    isRunning &&= isElder || silent <= GONE_FRAMES;
    silent = 0;
    message.moments.forEach((moment, back) => {
      const at = message.frame - back;
      if (at >= 0 && partner.keep(at, moment)) timeline.heard(at, moment);
    });
    if (!isRunning) return;
    clock.heard(timeline.frame() - 1 + wait - message.frame, message.ahead);
    check(message);
  };

  return {
    isRunning: (): boolean => isRunning,
    passFrame: (): number => {
      silent += 1;
      return silent;
    },
    differences: (): number => differences,
    partnerLeft: (): void => {
      partner.forget();
      isElder = true;
      isRunning = true;
    },
    hear: (bytes: Uint8Array): void => {
      const block = timeline.block();
      if (bytes[0] === KIND.ask && isRunning && block !== null) wholeMessage.pack(timeline.frame(), block).forEach(send);
      const sent = isRunning ? null : whole.hear(bytes);
      if (sent !== null) restart(sent.frame, sent.bytes);
      const message = sameMessage.unpack(bytes);
      if (message !== null) hearSame(message);
    },
  };
};

export { createSameEars };
