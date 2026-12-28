/* @layer renderer-hooks @kind logic */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { StudioEntry } from '../SpriteStudio.type';
import { itemPlaces } from './item-places';
import { scenePlaces } from './scene-places';
import { shownPlaces } from './shown-places';

const useEntryPlaces = (entry: StudioEntry | undefined): string[] => {
  const t = useT();
  return useMemo(() => [
    ...(entry?.target ? itemPlaces(entry.target).map((place) => t(`views-sprite-studio:itemPlace.${place}`)) : []),
    ...shownPlaces(entry?.screens ?? []),
    ...(entry?.target ? scenePlaces(entry.target).map((scene) => t(`views-sprite-studio:scenePlace.${scene}`)) : []),
  ], [entry, t]);
};

export { useEntryPlaces };
