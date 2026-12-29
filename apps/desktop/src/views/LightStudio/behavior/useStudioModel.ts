/* @layer renderer-hooks @kind hook */
import { useDeferredValue, useMemo } from 'react';
import { buildLightScene, screenObjects } from '@rotp/game-core';
import { openPlaces, screenOf } from '@app/light-editing';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { heightPicture } from './height-picture';
import type { AreaShot, StudioModel } from './light-studio.type';

const useStudioModel = (shot: AreaShot | null): StudioModel | null => {
  const newest = useLightStudioStore((s) => s.project);
  const moodId = useLightStudioStore((s) => s.mood);
  const project = useDeferredValue(newest);

  const built = useMemo(() => {
    if (!shot || !project) return null;
    const screen = screenOf(project, shot.area);
    const scene = buildLightScene(project, screen, shot.pixels);
    const objects = screenObjects(project, screen, shot.pixels);
    return { scene, objects, heights: heightPicture(scene), open: openPlaces(shot.pixels, objects, scene) };
  }, [project, shot]);

  return useMemo(() => {
    if (!built || !shot || !newest) return null;
    return { ...built, shot, project: newest, mood: newest.moods.find(({ id }) => id === moodId) ?? newest.moods[0] ?? null };
  }, [built, moodId, newest, shot]);
};

export { useStudioModel };
