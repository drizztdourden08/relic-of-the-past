/* @layer shared-together @kind logic */
import { columnBytes } from './column-bytes';
import { COLUMN, MOVING, SEND_EVERY, SLOTS, WHOLE_SLOTS } from './enemies.constants';
import type { EnemyCounts, EnemyWaySetup, FollowMessage, SlotBytes } from './enemies.type';
import { isProbe } from './is-probe';
import { leadMessage } from './lead-message';

const createLeadSide = ({ core, send }: EnemyWaySetup, counts: EnemyCounts) => {
  let frame = 0;
  let partner: Uint8Array | null = null;
  let heardBlow = 0;
  let refreshed = 0;
  let waiting: Uint8Array[] = [];

  const strike = (bytes: Uint8Array): void => {
    counts.blows += 1;
    if (!core.blow(bytes)) counts.refused += 1;
  };

  const tell = (block: Uint8Array, term: number): void => {
    const shown = Array.from({ length: SLOTS }, (_, slot) => slot).filter((slot) => block[COLUMN.state * SLOTS + slot] !== 0 && !isProbe(block, slot));
    const states = Uint8Array.from({ length: SLOTS }, (_, slot) => (shown.includes(slot) ? block[COLUMN.state * SLOTS + slot] ?? 0 : 0));
    const whole: SlotBytes[] = Array.from({ length: WHOLE_SLOTS }, (_, i) => (refreshed + i) % SLOTS)
      .map((slot) => ({ slot, bytes: columnBytes.read(block, slot, columnBytes.all) }));
    refreshed = (refreshed + WHOLE_SLOTS) % SLOTS;
    send(leadMessage.pack({ term, frame, heardBlow, states, whole, moving: shown.map((slot) => ({ slot, bytes: columnBytes.read(block, slot, MOVING) })) }));
  };

  return {
    step: (own: Uint8Array, term: number): void => {
      frame += 1;
      [...core.takeBlows(), ...waiting].forEach(strike);
      waiting = [];
      core.turn(partner === null ? [own] : [own, partner], frame);
      const block = frame % SEND_EVERY === 0 ? core.read() : null;
      if (block !== null) tell(block, term);
    },
    hear: ({ player, blows }: FollowMessage): void => {
      partner = player;
      for (const { id, bytes } of blows) {
        if (id <= heardBlow) continue;
        heardBlow = id;
        waiting.push(bytes);
      }
    },
    partnerLeft: (): void => {
      partner = null;
      heardBlow = 0;
    },
  };
};

export { createLeadSide };
