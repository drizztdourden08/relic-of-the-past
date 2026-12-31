/* @layer shared-storage @kind logic */
import { applyConnectionPatch } from '../connection-patch/randomizer-connection-patch';
import type { Profile, ProfilePatch } from '@app/profiles/types';

const orderedPacks = (packs: string[] | null): string[] | undefined => (packs && packs.length > 0 ? packs : undefined);

const applyPacks = (profile: Profile, { namePacks, spritePacks, mods, modNamePacks }: ProfilePatch): void => {
  if (namePacks !== undefined) profile.namePacks = orderedPacks(namePacks);
  if (spritePacks !== undefined) profile.spritePacks = orderedPacks(spritePacks);
  if (mods !== undefined) profile.mods = orderedPacks(mods);
  if (modNamePacks !== undefined) profile.modNamePacks = orderedPacks(modNamePacks);
};

const applyProfilePatch = (profile: Profile, patch: ProfilePatch): Profile => {
  const { name, language, msuPack, modRooms, randomizerConnection } = patch;
  if (randomizerConnection !== undefined) {
    profile.randomizer = applyConnectionPatch(profile.randomizer, randomizerConnection);
  }
  if (name != null) profile.name = name;
  if (language !== undefined) profile.language = language ?? undefined;
  if (msuPack !== undefined) profile.msuPack = msuPack ?? undefined;
  if (modRooms !== undefined) profile.modRooms = modRooms ?? undefined;
  applyPacks(profile, patch);
  return profile;
};

export { applyProfilePatch };
