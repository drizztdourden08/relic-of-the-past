/* @layer shared-features @kind logic */
import type { GraphicsSettings } from '../settings/graphics-settings.type';
import { GROUP_MASTERS } from './picture-parts.constants';
import type { PicturePartGroup } from './picture-parts.type';

const isPictureGroupOn = (settings: GraphicsSettings, group: PicturePartGroup): boolean => {
  const master: boolean | string = settings[GROUP_MASTERS[group]];
  return master !== false && master !== 'off';
};

export { isPictureGroupOn };
