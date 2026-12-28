/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { CATEGORY_ORDER, SPRITE_MANIFEST } from '@rotp/game-data';
import { useT } from '@drizztdourden08/brock-react';
import { useSpriteCategoryLabels } from '@app/hooks/sprite-category-labels';
import { ART_CATEGORY, ART_TILES, spriteUrl } from '../node-art';
import type { PictureLibrary } from './picture-library.type';

const usePictureLibrary = (drawingsOnly = false): PictureLibrary => {
  const t = useT();
  const labels = useSpriteCategoryLabels();
  return useMemo(() => ({
    sprites: drawingsOnly ? ART_TILES : [...SPRITE_MANIFEST, ...ART_TILES],
    categories: drawingsOnly ? [ART_CATEGORY] : [...CATEGORY_ORDER, ART_CATEGORY],
    categoryLabels: { ...labels, [ART_CATEGORY]: t('hud-editor:picture.drawings') },
    spriteUrl,
  }), [drawingsOnly, labels, t]);
};

export { usePictureLibrary };
