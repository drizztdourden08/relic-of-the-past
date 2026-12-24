/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { InputProfile } from '@rotp/input-mapping';
import { getInputManager } from '@app/input/input-manager/get-input-manager';

const useActiveInputProfile = (activeId: string | null): InputProfile | null => {
  const [, setVersion] = useState(0);

  useEffect(() => {
    const manager = getInputManager();
    const bump = (): void => setVersion((version) => version + 1);
    const offProfiles = manager.onProfilesChange(bump);
    const offSet = manager.onProfileSet(bump);
    return () => { offProfiles(); offSet(); };
  }, []);

  const manager = getInputManager();
  return manager.getProfiles().find((profile) => profile.id === activeId) ?? manager.getProfile();
};

export { useActiveInputProfile };
