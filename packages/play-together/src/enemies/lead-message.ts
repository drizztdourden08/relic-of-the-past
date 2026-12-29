/* @layer shared-together @kind logic */
import { byteReader } from './byte-reader';
import { COLUMNS, KIND, MOVING, SLOTS } from './enemies.constants';
import type { LeadMessage, SlotBytes } from './enemies.type';
import { wordBytes } from './word-bytes';

const packSlots = (slots: readonly SlotBytes[]): number[] => [slots.length, ...slots.flatMap(({ slot, bytes }) => [slot, ...bytes])];

const leadMessage = {
  pack: ({ term, frame, heardBlow, states, whole, moving }: LeadMessage): Uint8Array<ArrayBuffer> =>
    Uint8Array.from([KIND.lead, term, ...wordBytes(frame), ...wordBytes(heardBlow), ...states, ...packSlots(whole), ...packSlots(moving)]),
  unpack: (bytes: Uint8Array): LeadMessage | null => {
    const from = byteReader(bytes);
    if (from.byte() !== KIND.lead) return null;
    const slots = (size: number): SlotBytes[] =>
      Array.from({ length: Math.min(from.byte(), SLOTS) }, () => ({ slot: from.byte() % SLOTS, bytes: from.take(size) }));
    const message = {
      term: from.byte(), frame: from.word(), heardBlow: from.word(), states: from.take(SLOTS), whole: slots(COLUMNS), moving: slots(MOVING.length),
    };
    return from.isWhole() ? message : null;
  },
};

export { leadMessage };
