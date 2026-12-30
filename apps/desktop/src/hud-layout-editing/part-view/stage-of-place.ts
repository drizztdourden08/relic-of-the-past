/* @layer renderer-components @kind logic */
import { SCREEN_KEY } from '../layout-roots';
import { FILES_STAGE_KEY, MENU_STAGE_KEY, QUICK_STAGE_KEY } from './part-view.constants';
import type { HudContainer, HudLayout } from '@rotp/hud';
import type { LayoutPlace } from '../layout-refs';
import type { PartScene } from './part-view.type';

const stageOfPlace = (
  layout: HudLayout, place: LayoutPlace, frame: HudContainer,
): Pick<PartScene, 'key' | 'layout'> => {
  const { menu, quick, files } = layout;
  if (menu && place === 'menu') return { key: MENU_STAGE_KEY, layout: { ...layout, menu: { ...menu, shell: frame } } };
  if (files && place === 'files') return { key: FILES_STAGE_KEY, layout: { ...layout, files: { ...files, shell: frame } } };
  if (quick && place === 'quick') {
    return { key: QUICK_STAGE_KEY, layout: { ...layout, quick: { ...quick, root: frame } } };
  }
  return { key: SCREEN_KEY, layout: { ...layout, screen: frame } };
};

export { stageOfPlace };
