/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useMenuHero } from '@app/views/LayoutMenuView/behavior/useMenuHero';
import { menuShot } from './menu-shot';
import { NOTHING_PLACED } from './menu-preview.constants';
import { usePreviewPress } from './usePreviewPress';
import type { MenuPreview, MenuPreviewArgs } from './menu-preview.type';

const useMenuPreview = (args: MenuPreviewArgs): MenuPreview | null => {
  const { layout, root: { key }, sample: { slots }, glyphs, input } = args;
  const hero = useMenuHero(false);
  const pressGlyph = usePreviewPress(glyphs, slots, layout.menu?.roleButtons);
  const look = useMemo(() => menuShot(layout, key, input), [input, key, layout]);

  return useMemo(() => {
    if (!look) return null;
    const { shot, trouble } = look;
    if (!shot || trouble) return { placed: NOTHING_PLACED, numbers: {}, drawing: undefined, trouble };
    const { placed, focus, numbers, veil } = shot;
    const all = [...placed];
    return {
      placed: { all, buttons: [], rest: all, bounds: null }, numbers, drawing: { focus, hero, pressGlyph, veil }, trouble,
    };
  }, [hero, look, pressGlyph]);
};

export { useMenuPreview };
