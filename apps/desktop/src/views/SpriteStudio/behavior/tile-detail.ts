/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { StudioEntry } from '../SpriteStudio.type';
import { pictureCount } from './picture-count';

const tileDetail = (t: I18n['t'], { target }: StudioEntry, places: number): string => {
  if (!target) return t('views-sprite-studio:entry.doorway', { places });
  const { count, tiles } = pictureCount(target);
  return t(tiles ? 'views-sprite-studio:entry.tiles' : 'views-sprite-studio:entry.pictures', { count, places });
};

export { tileDetail };
