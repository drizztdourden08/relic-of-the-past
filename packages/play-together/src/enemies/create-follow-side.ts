/* @layer shared-together @kind logic */
import { blendSlot } from './blend-slot';
import { columnBytes } from './column-bytes';
import { createPlayClock } from './create-play-clock';
import { COLUMN, LATE_SAMPLES, MOVING, SEND_EVERY, SLOTS } from './enemies.constants';
import type { Blow, EnemyWaySetup, LeadMessage } from './enemies.type';
import { followMessage } from './follow-message';

const createFollowSide = ({ core, send }: EnemyWaySetup) => {
  const clock = createPlayClock();
  let local = 0;
  let base: Uint8Array | null = null;
  let heard: LeadMessage[] = [];
  let pending: Blow[] = [];
  let lastId = 0;
  let shown: Uint8Array | null = null;

  const show = (whole: Uint8Array): void => {
    if (heard.length === 0) return;
    const now = clock.at(local);
    const from = heard.filter(({ frame }) => frame <= now).at(-1) ?? heard[0];
    const to = heard.find(({ frame }) => frame > now);
    if (from === undefined) return;
    const block = whole.slice();
    block.set(from.states, COLUMN.state * SLOTS);
    for (const { slot, bytes } of from.moving) {
      columnBytes.write(block, slot, MOVING, bytes);
      const next = to?.moving.find((other) => other.slot === slot);
      if (to !== undefined && next !== undefined) blendSlot(block, slot, { bytes: next.bytes, part: (now - from.frame) / (to.frame - from.frame) });
    }
    core.write(block);
    shown = block;
  };

  return {
    step: (own: Uint8Array): void => {
      local += 1;
      base ??= core.read();
      if (base !== null) show(base);
      for (const bytes of core.takeBlows()) {
        lastId += 1;
        pending.push({ id: lastId, bytes });
      }
      if (local % SEND_EVERY === 0) send(followMessage.pack({ player: own, blows: pending }));
    },
    hear: (message: LeadMessage): void => {
      base ??= core.read();
      if (base === null || heard.some(({ frame }) => frame === message.frame)) return;
      for (const { slot, bytes } of message.whole) columnBytes.write(base, slot, columnBytes.all, bytes);
      heard = [...heard, message].sort((a, b) => a.frame - b.frame).slice(-LATE_SAMPLES);
      pending = pending.filter(({ id }) => id > message.heardBlow);
      clock.heard(local, message.frame);
    },
    takeOver: (): void => { if (shown !== null) core.write(shown); },
  };
};

export { createFollowSide };
