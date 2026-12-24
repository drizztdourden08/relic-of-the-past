/* @layer renderer-components @kind logic */
import { SCREEN_KEY } from '../layout-roots';
import { MENU_STAGE_KEY, QUICK_STAGE_KEY } from './part-view.constants';
import type { HudContainer, HudLayout } from '@rotp/hud';
import type { LayoutPlace } from '../layout-refs';
import type { PartScene } from './part-view.type';

const stageOfPlace = (
  layout: HudLayout, place: LayoutPlace, frame: HudContainer,
): Pick<PartScene, 'key' | 'layout'> => {
  const { menu, quick } = layout;
  if (menu && place === 'menu') return { key: MENU_STAGE_KEY, layout: { ...layout, menu: { ...menu, shell: frame } } };
  if (quick && place === 'quick') {
    return { key: QUICK_STAGE_KEY, layout: { ...layout, quick: { ...quick, root: frame } } };
  }
  return { key: SCREEN_KEY, layout: { ...layout, screen: frame } };
};

export { stageOfPlace };
