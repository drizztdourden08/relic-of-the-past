/* @layer shared-features @kind logic */
import type { GraphicsSettings } from '../settings/graphics-settings.type';
import { GROUP_MASTERS } from './picture-parts.constants';
import type { PicturePartGroup } from './picture-parts.type';

const isOn = (master: boolean | string): boolean => master !== false && master !== 'off';

const isPictureGroupOn = (settings: GraphicsSettings, group: PicturePartGroup): boolean => isOn(settings[GROUP_MASTERS[group]]);

export { isPictureGroupOn };
