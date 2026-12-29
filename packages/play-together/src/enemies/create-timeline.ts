/* @layer shared-together @kind logic */
import { sameBytes } from '../progress/same-bytes';
import type { Moments } from './create-same-ears.type';
import { createVerdictBook } from './create-verdict-book';
import { HISTORY, SHORT_JUMP } from './enemies.constants';
import type { Moment, RoomCore, Seat } from './enemies.type';
import { farthestJump } from './farthest-jump';

const createTimeline = (core: RoomCore, moments: readonly [Moments, Moments], seat: Seat) => {
  const before = new Map<number, Uint8Array>();
  const guessed = new Map<number, Uint8Array | null>();
  const verdicts = createVerdictBook();
  const partner = moments[seat === 0 ? 1 : 0];
  const corrected = { corrections: 0, jumps: 0 };
  let now: Uint8Array | null = null;
  let frame = 0;
  let dirty = Infinity;

  const strike = (at: number, side: number, blows: readonly Uint8Array[]): void => blows.forEach((bytes, i) => {
    const isTaken = core.blow(bytes);
    if (side === seat) verdicts.note(at, `${i}`, isTaken);
  });

  const turn = (at: number, block: Uint8Array): Uint8Array => {
    before.set(at, block);
    guessed.set(at, partner.playerAt(at));
    before.delete(at - HISTORY);
    guessed.delete(at - HISTORY);
    core.write(block);
    moments.forEach((side, i) => strike(at, i, side.find(at)?.blows ?? []));
    core.turn(moments.map((side) => side.playerAt(at)).filter((player) => player !== null), at);
    return core.read() ?? block;
  };

  return {
    block: (): Uint8Array | null => now,
    frame: (): number => frame,
    before: (at: number): Uint8Array | undefined => before.get(at),
    start: (at: number, block: Uint8Array): void => {
      before.clear();
      now = block;
      frame = at;
    },
    advance: (): void => {
      if (now !== null) now = turn(frame, now);
      frame += 1;
      verdicts.settle(frame);
    },
    heard: (at: number, moment: Moment): void => {
      const guess = guessed.get(at);
      if (moment.blows.length > 0 || !guess || !sameBytes(guess, moment.player)) dirty = Math.min(dirty, at);
    },
    correct: (): void => {
      const from = before.get(dirty);
      const shown = now;
      const first = dirty;
      dirty = Infinity;
      if (first >= frame || from === undefined || shown === null) return;
      let block = from;
      for (let at = first; at < frame; at += 1) block = turn(at, block);
      now = block;
      corrected.corrections += 1;
      if (farthestJump(shown, block) >= SHORT_JUMP) corrected.jumps += 1;
    },
    counts: () => ({ ...corrected, ...verdicts.counts() }),
  };
};

export { createTimeline };
