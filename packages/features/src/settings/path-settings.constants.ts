/* @layer shared-types @kind constants */
import type { PathSettings } from './path-settings.type';

const PATH_DEFAULTS: PathSettings = {
  pathOnClick: false,
  pathLook: 'pixels',
  pathColour: 'gold',
  pathStrength: 100,
  pathMoves: true,
  pathHidden: 'say',
  pathScreens: false,
};

export { PATH_DEFAULTS };
