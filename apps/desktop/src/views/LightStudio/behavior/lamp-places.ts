/* @layer renderer-components @kind logic */
import { screenOf, TILE } from '@app/light-editing';
import type { LampPlace, StudioModel } from './light-studio.type';

const lampPlaces = ({ project, shot, objects }: StudioModel): LampPlace[] => [
  ...screenOf(project, shot.area).lamps.map((lamp) => ({ ...lamp, owner: null })),
  ...objects.flatMap(({ key, object, x, y, isMirrored }) => object.lamps.map((lamp) => ({
    ...lamp, owner: key, x: x + (isMirrored ? object.cols * TILE - lamp.x : lamp.x), y: y + lamp.y,
  }))),
];

export { lampPlaces };
