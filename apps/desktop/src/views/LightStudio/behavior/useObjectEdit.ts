/* @layer renderer-hooks @kind hook */
import { useCallback } from 'react';
import type { ShadowObject } from '@rotp/game-core';
import { changeObject } from '@app/light-editing';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { useStudio } from './useStudio';

const useObjectEdit = (objectId: string) => {
  const { project } = useStudio();
  const change = useLightStudioStore((s) => s.change);
  return useCallback(
    (next: (object: ShadowObject) => ShadowObject, step?: string): void => change(changeObject(project, objectId, next), step),
    [change, objectId, project],
  );
};

export { useObjectEdit };
