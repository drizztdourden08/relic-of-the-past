/* @layer renderer-components @kind hook */
import { useCallback, useEffect } from 'react';
import { hostApi, useProfilesStore, useSettings } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { addExampleMod } from '@app/mods/run/add-example-mod';
import { modsOffReason } from '@app/mods/run/mods-off-reason';
import { readMods } from '@app/mods/run/read-mods';
import { setModOn } from '@app/mods/run/set-mod-on';
import { useModsStore } from '@app/stores/mods-store';
import { MODS_DOMAIN } from '../ModsPage.constants';

const useModsPage = () => {
  const { settings } = useSettings<AppSettings>();
  const profile = useProfilesStore((state) => state.active);
  const { found, stops, read } = useModsStore();

  useEffect(() => { if (!read) void readMods(); }, [read]);

  const toggle = useCallback((id: string, on: boolean) => void setModOn(id, on), []);
  const lookAgain = useCallback(() => void readMods(), []);
  const addExample = useCallback(() => void addExampleMod().then(readMods), []);
  const api = hostApi();
  const openFolder = api === null ? null : () => void api.revealDataDomain(MODS_DOMAIN);

  return { found, stops, on: profile?.mods ?? [], off: modsOffReason(profile, settings), toggle, lookAgain, addExample, openFolder };
};

export { useModsPage };
