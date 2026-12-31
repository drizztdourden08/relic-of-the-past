/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { useLocale, useProfilesStore, useSettings, useWindowKind } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { useModsStore } from '@app/stores/mods-store';
import { modsOffReason } from './mods-off-reason';
import { readMods } from './read-mods';
import { syncMods } from './sync-mods';
import { useModRules } from '../rules/useModRules';
import { useSentToWindows } from './useSentToWindows';
import { wantedMods } from './wanted-mods';

const useModsRuntime = (): void => {
  const { settings } = useSettings<AppSettings>();
  const profile = useProfilesStore((state) => state.active);
  const { locale } = useLocale();
  const { kind } = useWindowKind();
  const { read, found, stops } = useModsStore();
  const off = modsOffReason(profile, settings) !== null;
  const profileId = profile?.id ?? null;
  const on = profile?.mods;

  useSentToWindows();
  useModRules(kind === 'main');

  useEffect(() => { useModsStore.setState({ language: locale.slice(0, 2) }); }, [locale]);

  useEffect(() => { if (!off && !read) void readMods(); }, [off, read]);

  useEffect(() => {
    void syncMods({ profileId: off ? null : profileId, mods: off ? [] : wantedMods(found, on ?? [], stops), runsCode: kind === 'main' });
  }, [off, profileId, found, on, stops, kind]);
};

export { useModsRuntime };
