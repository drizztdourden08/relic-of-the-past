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
import { useModsStart } from '../start/useModsStart';

const useModsRuntime = (): void => {
  const { settings } = useSettings<AppSettings>();
  const profile = useProfilesStore((state) => state.active);
  const { locale } = useLocale();
  const { kind } = useWindowKind();
  const { read, found, about, stops, crashed } = useModsStore();
  const off = modsOffReason(profile, settings, crashed !== null) !== null;
  const profileId = profile?.id ?? null;
  const on = profile?.mods;

  useSentToWindows();
  useModRules(kind === 'main');

  useEffect(() => { useModsStore.setState({ language: locale.slice(0, 2) }); }, [locale]);

  useEffect(() => { if (!off && !read) void readMods(); }, [off, read]);

  const checked = useModsStart({ main: kind === 'main', off, read });

  useEffect(() => {
    const runs = checked && !off;
    void syncMods({ profileId: runs ? profileId : null, mods: runs ? wantedMods({ found, about, stops }, on ?? []) : [], runsCode: kind === 'main' });
  }, [checked, off, profileId, found, about, on, stops, kind]);
};

export { useModsRuntime };
