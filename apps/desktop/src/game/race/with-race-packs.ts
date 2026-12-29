/* @layer renderer-lib @kind logic */
import { canonicalJson } from '@rotp/run-record';
import { racePacks } from './race-packs';

const plain = (value: unknown): string => canonicalJson(Array.isArray(value) && value.length === 0 ? null : value ?? null);

const withRacePacks = (profile: Profile): { profile: Profile; changed: boolean } => {
  if (profile.race === undefined) return { profile, changed: false };
  const locked = racePacks.locked(profile.race);
  const changed = Object.entries(locked).some(([key, value]) => plain(profile[key as keyof typeof locked]) !== plain(value));
  return { profile: changed ? { ...profile, ...locked } : profile, changed };
};

export { withRacePacks };
