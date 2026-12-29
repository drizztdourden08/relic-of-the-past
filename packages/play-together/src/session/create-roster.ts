/* @layer shared-together @kind logic */
import { createTrack } from '../motion/create-track';
import type { Member, Roster } from './create-roster.type';
import { MAX_OTHERS } from './session.constants';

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
