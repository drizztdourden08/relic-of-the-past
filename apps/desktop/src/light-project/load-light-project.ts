/* @layer renderer-app @kind logic */
import { requireHostApi } from '@drizztdourden08/brock-react';
import { EMPTY_SHADOW_PROJECT } from '@rotp/game-core';
import { useLightStudioStore } from '@app/stores/light-studio-store';

const loading: { current: Promise<void> | null } = { current: null };

const readProject = async (): Promise<void> => {
  const project = await requireHostApi().shadowCasting.load().catch(() => null);
  useLightStudioStore.getState().load(project ?? EMPTY_SHADOW_PROJECT);
};

const loadLightProject = (): Promise<void> => {
  if (useLightStudioStore.getState().project) return Promise.resolve();
  loading.current ??= readProject().finally(() => { loading.current = null; });
  return loading.current;
};

export { loadLightProject };
