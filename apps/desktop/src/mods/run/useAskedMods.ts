/* @layer renderer-app @kind hook */
import { useMemo } from 'react';
import { useProfilesStore, useSettings, useWidgetSlice } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { useModsStore } from '@app/stores/mods-store';
import type { AskedMods } from '@app/stores/mods-store';
import { MOD_ASKED_SLICE } from './mod-relay.constants';
import { modsOffReason } from './mods-off-reason';
import { wantedMods } from './wanted-mods';

const useAskedMods = (main: boolean): AskedMods | null => {
  const relayed = useWidgetSlice<AskedMods | null>(MOD_ASKED_SLICE) ?? null;
  const { settings } = useSettings<AppSettings>();
  const profile = useProfilesStore((state) => state.active);
  const { found, about, stops, crashed } = useModsStore();
  const own = useMemo((): AskedMods | null => (profile === null || modsOffReason(profile, settings, crashed !== null) !== null
    ? null
    : { profileId: profile.id, ids: wantedMods({ found, about, stops }, profile.mods ?? []).map(({ id }) => id) }), [about, crashed, found, profile, settings, stops]);
  return main ? own : relayed;
};

export { useAskedMods };
