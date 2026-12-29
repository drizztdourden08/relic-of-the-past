/* @layer renderer-app @kind logic */
import { requireHostApi } from '@drizztdourden08/brock-react';
import { useLightStudioStore } from '@app/stores/light-studio-store';

const saveLightProject = async (): Promise<void> => {
  const { project, keep } = useLightStudioStore.getState();
  if (!project) return;
  await requireHostApi().shadowCasting.save(project);
  keep();
};

export { saveLightProject };
