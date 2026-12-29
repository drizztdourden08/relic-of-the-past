/* @layer packages @kind logic */
import type { PlayStateMember } from '@drizztdourden08/archipelia-lobby-protocol';

const membersOver = (members: readonly PlayStateMember[], places: number | null): string[] => {
  if (places === null) return [];
  const inside = members.filter(({ admission }) => admission === 'approved');
  const hosts = inside.filter(({ host }) => host);
  const guests = inside.filter(({ host }) => !host);
  return guests.slice(Math.max(0, places - hosts.length)).map(({ id }) => id);
};

export { membersOver };
