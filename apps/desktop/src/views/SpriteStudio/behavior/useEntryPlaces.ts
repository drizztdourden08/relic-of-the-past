/* @layer renderer-hooks @kind logic */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { StudioEntry } from '../SpriteStudio.type';
import { itemPlaces } from './item-places';
import { placeNames } from './place-names';

const useEntryPlaces = (entry: StudioEntry | undefined): string[] => {
  const t = useT();
  return useMemo(() => [
    ...(entry?.target ? itemPlaces(entry.target).map((place) => t(`views-sprite-studio:itemPlace.${place}`)) : []),
    ...placeNames(entry?.screens ?? []),
  ], [entry, t]);
};

export { useEntryPlaces };
