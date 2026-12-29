/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import type { WorldMarkPictures } from '@app/compounds/HudWorldMap/HudWorldMap.type';
import { useHeroWearing } from '@app/game/player-sheet/useHeroWearing';
import { heroHeadPicture } from '@rotp/game-core';
import { createMarkPictures } from './create-mark-pictures';
import { worldSigns } from './world-signs';

const useMarkPictures = (isWanted: boolean): WorldMarkPictures | undefined => {
  const { sheet, row } = useHeroWearing();
  const signs = useMemo(() => (isWanted ? worldSigns() : null), [isWanted]);
  return useMemo(() => {
    if (!signs) return undefined;
    const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const head = sheet && row ? heroHeadPicture(sheet.pixels, row) : null;
    return createMarkPictures(signs, head, () => lessMotion.matches);
  }, [row, sheet, signs]);
};

export { useMarkPictures };
