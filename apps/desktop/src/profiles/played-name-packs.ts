/* @layer shared-storage @kind logic */
import type { Profile } from '@app/profiles/types';

const playedNamePacks = ({ modNamePacks = [], namePacks = [] }: Pick<Profile, 'modNamePacks' | 'namePacks'>): string[] =>
  [...new Set([...modNamePacks, ...namePacks])];

export { playedNamePacks };
