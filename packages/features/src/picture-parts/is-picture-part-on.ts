/* @layer shared-features @kind logic */
import type { GraphicsSettings } from '../settings/graphics-settings.type';
import type { PicturePart } from './picture-parts.type';

const isPicturePartOn = ({ pictureParts }: Pick<GraphicsSettings, 'pictureParts'>, part: PicturePart): boolean => pictureParts[part] !== false;

export { isPicturePartOn };
