/* @layer shared-features @kind constants */
import type { FlyingTilesSettings } from './flying-tiles.type';

const HOLLOW_MARK = '#';

const FLYING_TILES_DEFAULTS: FlyingTilesSettings = {
  flyingTilesMode: 'vanilla',
  flyingTileDesign: 'triforce',
  flyingTileSet: ['triforce', 'shield', 'cucco'],
};

export { FLYING_TILES_DEFAULTS, HOLLOW_MARK };
