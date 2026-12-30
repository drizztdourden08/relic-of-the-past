/* @layer renderer-lib @kind logic */
import { inputIconData } from '@drizztdourden08/tessera/primitives';
import type { InputIconPicture } from '@drizztdourden08/tessera/primitives';
import { BODY_COLOR, OPEN_COLOR } from './tessera-pictures.constants';

const tesseraPicture = (picture: InputIconPicture): string | null => {
  const icon = inputIconData(picture);
  if (!icon) return null;
  const { width = 0, height = 0, body } = icon;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replaceAll(OPEN_COLOR, BODY_COLOR))}`;
};

export { tesseraPicture };
