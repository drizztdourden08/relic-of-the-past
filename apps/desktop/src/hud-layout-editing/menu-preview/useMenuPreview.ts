/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { buildMenuData } from '@app/hud/menu-data';
import { useMenuHero } from '@app/views/LayoutMenuView/behavior/useMenuHero';
import { menuShot } from './menu-shot';
import { sampleMenuGame } from './sample-menu-game';
import { NOTHING_PLACED } from './menu-preview.constants';
import { usePreviewPress } from './usePreviewPress';
import type { MenuPreview, MenuPreviewArgs } from './menu-preview.type';

const useMenuPreview = (args: MenuPreviewArgs): MenuPreview | null => {
  const { layout, root, sample, words, preview, glyphs } = args;
  const { slots, dataScope, filledSlots, view: size } = sample;
  const { sample: owned, mail } = preview;
  const { key } = root;
  const t = useT();
  const text = useText();
  const hero = useMenuHero(false);
  const pressGlyph = usePreviewPress(glyphs, slots);

  const data = useMemo(() => {
    const built = buildMenuData(sampleMenuGame({ sample: owned, mail }, slots), { t, text });
    return { ...built, numbers: { ...dataScope, ...built.numbers } };
  }, [dataScope, mail, owned, slots, t, text]);

  const look = useMemo(
    () => menuShot(layout, key, { data, size, words, filledSlots }),
    [data, filledSlots, key, layout, size, words],
  );

  return useMemo(() => {
    if (!look) return null;
    const { shot, trouble } = look;
    if (!shot) return { placed: NOTHING_PLACED, numbers: {}, drawing: undefined, trouble };
    const { placed, focus, numbers, veil } = shot;
    const all = [...placed];
    return {
      placed: { all, buttons: [], rest: all, bounds: null }, numbers, drawing: { focus, hero, pressGlyph, veil }, trouble,
    };
  }, [hero, look, pressGlyph]);
};

export { useMenuPreview };
