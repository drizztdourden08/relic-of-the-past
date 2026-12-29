/* @layer renderer-hooks @kind hook */
import { useCallback, useState } from 'react';
import { saveLightProject } from '@app/light-project';
import { log } from '@app/log-bus';
import { errorMessage } from '@app/storage/error-message';

const useSaveLight = (): { save: () => Promise<boolean>; problem: string | null } => {
  const [problem, setProblem] = useState<string | null>(null);

  const save = useCallback(async () => {
    try {
      await saveLightProject();
      setProblem(null);
      return true;
    } catch (error) {
      setProblem(errorMessage(error));
      log.error(`[LightStudio] Save failed: ${errorMessage(error)}`);
      return false;
    }
  }, []);

  return { save, problem };
};

export { useSaveLight };
