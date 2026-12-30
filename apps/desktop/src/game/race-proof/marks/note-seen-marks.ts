/* @layer renderer-lib @kind logic */
import { readMark } from '@rotp/run-proof';
import type { SeenMark, SeenMarks } from '@rotp/run-proof';
import type { RaceLobbyState } from '@rotp/race-lobby';
import { liveProof } from '../live-proof';

const isKnown = (marks: readonly SeenMark[], { part, tick }: SeenMark): boolean => marks.some((mark) => mark.part === part && mark.tick === tick);

const listOf = (seen: SeenMarks[], row: Omit<SeenMarks, 'marks'>): SeenMark[] => {
  const known = seen.find(({ member }) => member === row.member);
  if (known !== undefined) return known.marks;
  const fresh: SeenMarks = { ...row, marks: [] };
  seen.push(fresh);
  return fresh.marks;
};

const noteSeenMarks = ({ standings, results, memberId }: Pick<RaceLobbyState, 'standings' | 'results' | 'memberId'>): void => {
  const { current } = liveProof;
  if (current === null) return;
  (results?.rows ?? standings).forEach(({ member, displayName, progress, arrivedAt }) => {
    const read = readMark(progress?.text);
    if (read === null) return;
    const mark = { ...read, at: arrivedAt ?? 0 };
    const marks = listOf(current.log.seen, { member, name: displayName, isMe: member === memberId });
    if (!isKnown(marks, mark)) marks.push(mark);
  });
};

export { noteSeenMarks };
