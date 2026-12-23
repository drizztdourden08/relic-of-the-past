/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { all, gameScreenIdOf } from '@rotp/game-data';
import { screenLabel } from '@app/game/record-text';
import { GROUP_KEYS } from '../ManualSaveDialog.constants';
import type { ScreenRow } from '../ManualSaveDialog.type';

/** Every screen record the game can load, by its id with its name, grouped by kind. */
const useScreenRows = (): ScreenRow[] => {
  const t = useT();

  return useMemo(() => all('screen')
    .filter((screen) => gameScreenIdOf(screen) !== null)
    .map((screen) => ({ id: screen.id, label: screenLabel(screen.id), group: t(GROUP_KEYS[screen.kind]) })), [t]);
};

export { useScreenRows };
