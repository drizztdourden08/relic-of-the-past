/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { useLocale, useWindowKind } from '@drizztdourden08/brock-react';
import { useModsStore } from '@app/stores/mods-store';
import { useModPacks } from '../content/useModPacks';
import { useModRooms } from '../rooms/useModRooms';
import { useModRules } from '../rules/useModRules';
import { useModColours } from '../shell/useModColours';
import { useModsStart } from '../start/useModsStart';
import { readMods } from './read-mods';
import { syncMods } from './sync-mods';
import { useAskedMods } from './useAskedMods';
import { useSentToWindows } from './useSentToWindows';

const useModsRuntime = (): void => {
  const { locale } = useLocale();
  const main = useWindowKind().kind === 'main';
  const allowed = useAskedMods(main);
  const { read, found } = useModsStore();
  const wanted = allowed !== null;
  const checked = useModsStart({ main, off: !wanted, read });
  const asked = checked ? allowed : null;

  useSentToWindows();
  useModRooms(main);
  useModRules(main);
  useModPacks(main);
  useModColours();

  useEffect(() => { useModsStore.setState({ language: locale.slice(0, 2) }); }, [locale]);

  useEffect(() => { if (wanted && !read) void readMods({ prepares: main }); }, [main, wanted, read]);

  useEffect(() => {
    if (main) useModsStore.setState({ asked });
    const mods = (asked?.ids ?? []).flatMap((id) => found.flatMap((one) => (one.ok && one.id === id ? [one.mod] : [])));
    void syncMods({ profileId: asked?.profileId ?? null, mods, runsCode: main });
  }, [main, asked, found]);
};

export { useModsRuntime };
