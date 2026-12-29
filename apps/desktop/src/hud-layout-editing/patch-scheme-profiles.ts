/* @layer renderer-components @kind logic */
import { writeInputProfiles } from '@app/storage/profile-data-store';
import { activeProfileId } from '@app/hud/active-profile';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { resolveModernBindings } from '@rotp/input-mapping';
import type { ModernBindings } from '@rotp/game-data';
import type { InputProfile } from '@rotp/input-mapping';
import { knownDevices } from './known-devices';
import { storedInputProfiles } from './stored-input-profiles';

const storedModernOf = (profile: InputProfile): ModernBindings | null => {
  if (profile.modern) return profile.modern;
  const bindings = resolveModernBindings(profile, knownDevices());
  return bindings ? { core: bindings.core, slots: [] } : null;
};

const patchProfile = (profile: InputProfile, change: (modern: ModernBindings) => ModernBindings): InputProfile => {
  const modern = storedModernOf(profile);
  return modern ? { ...profile, modern: change(modern), modifiedAt: Date.now() } : profile;
};

const patchSchemeProfiles = async (
  schemeId: string,
  change: (modern: ModernBindings) => ModernBindings,
): Promise<InputProfile[] | null> => {
  const profileId = await activeProfileId();
  if (!profileId) return null;
  const loaded = await storedInputProfiles(profileId);
  const next = loaded.map((profile) => (profile.id === schemeId ? patchProfile(profile, change) : profile));
  await writeInputProfiles(profileId, next);
  const manager = getInputManager();
  manager.setProfiles(next);
  const active = next.find((profile) => profile.id === manager.getProfile()?.id);
  if (active) manager.setProfile(active);
  return next;
};

export { patchSchemeProfiles };
