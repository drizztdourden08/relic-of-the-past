/* @layer renderer-app @kind logic */
import type { ExitLookup, ExitName } from './find-exit.type';
import type { LiveQuarter, LiveScreen } from './hand-play.type';
import { nearExits } from './near-exits';
import { quarterNames } from './quarter-names';

const refuse = (error: string, nearMatches: readonly string[]): ExitLookup => ({ refusal: { ok: false, error, nearMatches } });

const findExit = ({ quarters }: LiveScreen, { id, screen }: ExitName): ExitLookup => {
  const searched = screen === undefined ? quarters : quarters.filter(({ screenId }) => screenId === screen);
  if (searched.length === 0) {
    return refuse(`"${screen}" is not part of the area loaded now, which is ${quarterNames(quarters)}`, []);
  }
  const holders = searched.flatMap((quarter: LiveQuarter) => {
    const exit = quarter.screen.exits.find((candidate) => candidate.id === id);
    return exit ? [{ quarter, exit }] : [];
  });
  const [first] = holders;
  if (first && (holders.length === 1 || first.quarter === quarters[0])) return first;
  if (first) {
    const holding = quarterNames(holders.map(({ quarter }) => quarter));
    return refuse(`the exit "${id}" is on more than one quarter of this area (${holding}): pass screen with one of them`, []);
  }
  return refuse(
    `no exit "${id}" on ${quarterNames(searched)}; rotp_list_exits gives the ids of every quarter loaded now`,
    nearExits(searched, id),
  );
};

export { findExit };
