/* @layer renderer-lib @kind hook */
import { useEffect } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { raceLayoutOf } from '@app/game/race/race-layout-of';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useModsStore } from '@app/stores/mods-store';
import { applyLayoutInUse } from './apply-layout-in-use';

const useLayoutInUse = (): void => {
  const chosen = useControlSchemeStore((s) => s.bindings?.layoutId);
  const race = useProfilesStore((s) => s.active?.race);
  const layoutId = race === undefined || race.ownGroups.includes('hud') ? chosen : raceLayoutOf(race);

  const packsKey = useModsStore((s) => s.packsOn.join());

  useEffect(() => {
    const abort = new AbortController();
    void applyLayoutInUse(layoutId, () => abort.signal.aborted);
    return () => { abort.abort(); };
  }, [layoutId, packsKey]);
};

export { useLayoutInUse };
