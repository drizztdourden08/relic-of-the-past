/* @layer renderer-app @kind hook */
import { useEffect, useState } from 'react';
import { listNormalSaves } from '@app/storage/saves-store';

const useManualSaveNames = (profileId: string | null): string[] => {
  const [names, setNames] = useState<string[]>([]);

  useEffect(() => {
    let current = true;
    if (profileId === null) {
      setNames([]);
      return undefined;
    }
    void listNormalSaves(profileId).then(
      (saves) => { if (current) setNames(saves.map((save) => save.name)); },
      () => { if (current) setNames([]); },
    );
    return () => { current = false; };
  }, [profileId]);

  return names;
};

export { useManualSaveNames };
