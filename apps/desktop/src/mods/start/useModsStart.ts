/* @layer renderer-app @kind hook */
import { useEffect, useState } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { useModsStore } from '@app/stores/mods-store';
import { checkStart } from './check-start';
import { startWatch } from './start-watch';
import type { ModsStartFacts } from './useModsStart.type';

const begin = async (): Promise<void> => {
  const { active } = useProfilesStore.getState();
  if (active === null) return;
  await checkStart(active);
  if (useModsStore.getState().crashed === null && active.mods !== undefined) await startWatch.begin(active.mods);
};

const useModsStart = ({ main, off, read }: ModsStartFacts): boolean => {
  const [checked, setChecked] = useState(!main);

  useEffect(() => {
    if (!checked && !off && read) void begin().finally(() => setChecked(true));
  }, [checked, off, read]);

  useEffect(() => {
    const end = (): void => { void startWatch.end(); };
    window.addEventListener('pagehide', end);
    return () => window.removeEventListener('pagehide', end);
  }, []);

  return checked;
};

export { useModsStart };
