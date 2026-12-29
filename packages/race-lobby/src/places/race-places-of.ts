/* @layer packages @kind logic */
import type { PlayStateMember, ResultRow, StandingRow } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlacesInput, RacePlace } from './race-places.type';
import { STATE_ORDER } from './race-places.constants';

const placeless = (row: StandingRow, member: PlayStateMember | undefined, me: string | null): RacePlace => {
  const [done = null, total = null] = row.progress?.values ?? [];
  return {
    member: row.member,
    name: row.displayName,
    isHost: member?.host === true,
    isMe: row.member === me,
    state: row.state,
    place: null,
    done,
    total,
    timeMs: row.timeMs ?? null,
  };
};

const unseen = ({ id, displayName, host }: PlayStateMember, me: string | null): RacePlace =>
  ({ member: id, name: displayName, isHost: host, isMe: id === me, state: 'hidden', place: null, done: null, total: null, timeMs: null });

const ahead = (left: RacePlace, right: RacePlace): number =>
  STATE_ORDER[left.state] - STATE_ORDER[right.state]
  || (left.timeMs ?? 0) - (right.timeMs ?? 0)
  || (right.done ?? 0) - (left.done ?? 0);

const isRanked = ({ state, done }: RacePlace): boolean =>
  state === 'finished' || ((state === 'running' || state === 'paused') && done !== null);

const isLevel = (left: RacePlace, right: RacePlace | undefined): boolean =>
  right !== undefined && isRanked(right) && ahead(left, right) === 0;

const withPlaces = (sorted: readonly RacePlace[]): RacePlace[] => sorted.map((row, index) => {
  if (!isRanked(row)) return row;
  const first = sorted.findIndex((other) => isLevel(row, other));
  return { ...row, place: (first === -1 ? index : first) + 1 };
});

const endedPlaces = (results: readonly ResultRow[], placeOf: (row: StandingRow) => RacePlace): RacePlace[] => results
  .filter(({ state }) => state !== 'removed')
  .map((row) => {
    const isOver = row.state === 'finished' || row.state === 'forfeit';
    return { ...placeOf(row), place: row.place, state: isOver ? row.state : 'unfinished' as const };
  });

const racePlacesOf = ({ members, rows, results, me }: PlacesInput): RacePlace[] => {
  const byId = new Map(members.map((member) => [member.id, member]));
  const placeOf = (row: StandingRow): RacePlace => placeless(row, byId.get(row.member), me);
  if (results !== null) return endedPlaces(results, placeOf);
  const seen = new Set(rows.map(({ member }) => member));
  const shown = rows.filter(({ state }) => state !== 'removed').map(placeOf);
  const others = members.filter(({ id, admission }) => !seen.has(id) && admission !== 'removed').map((member) => unseen(member, me));
  return withPlaces([...shown, ...others].sort(ahead));
};

export { racePlacesOf };
