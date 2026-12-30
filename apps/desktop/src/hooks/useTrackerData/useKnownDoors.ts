/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { knownDoorsAt } from '@app/game/moved-entrances';
import { useGameUIStore } from '@app/stores/game-ui-store';

const useKnownDoors = (): string => {
  const place = useGameUIStore(({ map }) => `${map.isIndoors}:${map.palaceIndex}`);
  return useMemo(() => knownDoorsAt(place), [place]);
};

export { useKnownDoors };
