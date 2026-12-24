/* @layer renderer-app @kind logic */
import type { LiveQuarter } from './hand-play.type';

const nearExits = (quarters: readonly LiveQuarter[], id: string): string[] => {
  const wanted = id.toLowerCase();
  const all = quarters.flatMap(({ screen }) => screen.exits);
  const near = all.filter((exit) => wanted !== ''
    && (exit.id.toLowerCase().includes(wanted) || exit.label.toLowerCase().includes(wanted)));
  return [...new Set((near.length > 0 ? near : all).map((exit) => exit.id))];
};

export { nearExits };
