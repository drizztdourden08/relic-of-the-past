/* @layer renderer-app @kind logic */
import { LONGEST_HOLD_MS } from '../stream.constants';
import type { HeldItem } from '../stream.type';

const line = { hold: null as number | null, waiting: [] as HeldItem[], timer: 0 };

const waitOf = (at: number): number =>
  (line.hold === null ? 0 : Math.min(LONGEST_HOLD_MS, at + line.hold - Date.now()));

const release = (): void => {
  window.clearTimeout(line.timer);
  line.timer = 0;
  for (let next = line.waiting[0]; next !== undefined && waitOf(next.at) <= 0; next = line.waiting[0]) {
    line.waiting.shift();
    next.run();
  }
  const [next] = line.waiting;
  if (next !== undefined) line.timer = window.setTimeout(release, Math.ceil(waitOf(next.at)));
};

const holdLine = {
  take: (at: number, run: () => void): void => {
    if (line.waiting.length === 0 && waitOf(at) <= 0) {
      run();
      return;
    }
    line.waiting.push({ at, run });
    if (line.timer === 0) release();
  },
  setHold: (hold: number | null): void => {
    line.hold = hold;
    release();
  },
  momentNow: (): number => Date.now() - (line.hold ?? 0),
  clear: (): void => {
    line.waiting = [];
    line.hold = null;
    release();
  },
};

export { holdLine };
