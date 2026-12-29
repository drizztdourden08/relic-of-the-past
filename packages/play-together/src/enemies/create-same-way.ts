/* @layer shared-together @kind logic */
import { blockProof } from './block-proof';
import { createMoments } from './create-moments';
import { createRoomClock } from './create-room-clock';
import { createSameEars } from './create-same-ears';
import { createTimeline } from './create-timeline';
import { ASK_EVERY, GONE_FRAMES, KIND, MOMENTS, PROOF_BACK, SEND_EVERY } from './enemies.constants';
import type { EnemyWay, EnemyWaySetup } from './enemies.type';
import { sameMessage } from './same-message';

const createSameWay = ({ core, seat, isFirst, wait = 0, send }: EnemyWaySetup): EnemyWay => {
  const moments = [createMoments(), createMoments()] as const;
  const own = moments[seat];
  const partner = moments[seat === 0 ? 1 : 0];
  const timeline = createTimeline(core, moments, seat);
  const clock = createRoomClock();
  const ears = createSameEars({ core, own, partner, timeline, clock, wait, isFirst, send });
  let struck: readonly Uint8Array[] = [];
  let waited = 0;

  const tell = (): void => {
    const last = timeline.frame() - 1 + wait;
    const proven = timeline.before(timeline.frame() - PROOF_BACK);
    send(sameMessage.pack({
      frame: last,
      ahead: clock.ahead(),
      proofFrame: proven === undefined ? 0 : timeline.frame() - PROOF_BACK,
      proof: blockProof(proven ?? new Uint8Array()),
      moments: Array.from({ length: MOMENTS }, (_, back) => own.find(last - back)).filter((moment) => moment !== undefined),
    }));
  };

  const ask = (block: Uint8Array): void => {
    core.write(block);
    waited += 1;
    if (waited % ASK_EVERY === 1) send(Uint8Array.from([KIND.ask]));
  };

  return {
    step: () => {
      const player = core.player();
      const block = timeline.block() ?? core.read();
      if (player === null || block === null) return;
      if (timeline.block() === null) timeline.start(0, block);
      if (ears.passFrame() === GONE_FRAMES) partner.forget();
      if (!ears.isRunning()) return ask(block);
      waited = 0;
      timeline.correct();
      struck = [...struck, ...core.takeBlows()];
      for (let turns = clock.turnsNow(); turns > 0; turns -= 1) {
        own.keep(timeline.frame() + wait, { player, blows: struck });
        struck = [];
        timeline.advance();
      }
      if (timeline.frame() % SEND_EVERY === 0) tell();
    },
    hear: ears.hear,
    partnerLeft: ears.partnerLeft,
    counts: () => ({ ...timeline.counts(), differences: ears.differences() }),
  };
};

export { createSameWay };
