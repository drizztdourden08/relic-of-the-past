/* @layer shared-together @kind logic */
import { createTrack } from '../motion/create-track';
import type { Track } from '../motion/motion.type';
import { MAX_OTHERS } from './session.constants';

interface Member {
  slot: number;
  name: string;
  sheet: string | null;
  track: Track;
}

interface Roster {
  /** The member, taken in when there is room. Null when seven others are here already. */
  meet: (id: string) => Member | null;
  drop: (id: string) => void;
  members: () => readonly (readonly [string, Member])[];
}

const createRoster = (): Roster => {
  const members = new Map<string, Member>();

  const freeSlot = (): number | undefined => {
    const taken = new Set([...members.values()].map(({ slot }) => slot));
    return Array.from({ length: MAX_OTHERS }, (_, slot) => slot).find((slot) => !taken.has(slot));
  };

  const meet = (id: string): Member | null => {
    const known = members.get(id);
    if (known !== undefined) return known;
    const slot = freeSlot();
    if (slot === undefined) return null;
    const member: Member = { slot, name: '', sheet: null, track: createTrack() };
    members.set(id, member);
    return member;
  };

  return { meet, drop: (id) => { members.delete(id); }, members: () => [...members] };
};

export { createRoster };
export type { Member };
