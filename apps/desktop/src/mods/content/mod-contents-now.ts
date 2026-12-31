/* @layer renderer-app @kind logic */
import type { ModContent } from '@rotp/mods';
import type { Profile } from '@app/profiles/types';
import { useModsStore } from '@app/stores/mods-store';
import { modsOffReason } from '../run/mods-off-reason';
import type { ModsSettings } from '../run/mods-off-reason.type';
import { wantedMods } from '../run/wanted-mods';

const modContentsNow = (profile: Pick<Profile, 'race' | 'mods'>, settings: ModsSettings): ModContent[] => {
  const state = useModsStore.getState();
  if (modsOffReason(profile, settings, state.crashed !== null) !== null) return [];
  return wantedMods(state, profile.mods ?? []).flatMap(({ id }) => state.contents[id] ?? []);
};

export { modContentsNow };
