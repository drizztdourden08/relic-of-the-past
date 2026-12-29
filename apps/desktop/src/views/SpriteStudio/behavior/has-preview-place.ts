/* @layer renderer-components @kind logic */
import type { StudioEntry } from '../SpriteStudio.type';

const hasPreviewPlace = ({ kind, screens }: StudioEntry): boolean => kind === 'item' || screens.length > 0;

export { hasPreviewPlace };
