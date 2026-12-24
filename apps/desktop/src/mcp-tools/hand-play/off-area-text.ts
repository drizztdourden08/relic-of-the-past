/* @layer renderer-app @kind logic */
import { TILE_PX } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';

const offAreaText = ({ ground }: LiveScreen): string => {
  const { origin, span } = ground;
  const last = span * TILE_PX - 1;
  return `the point is outside the area loaded now, world x ${origin.x} to ${origin.x + last} and y ${origin.y} to `
    + `${origin.y + last}: take an exit of rotp_list_exits that leads there, then call again`;
};

export { offAreaText };
