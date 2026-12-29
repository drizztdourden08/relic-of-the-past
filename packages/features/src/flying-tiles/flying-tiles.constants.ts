/* @layer shared-features @kind constants */
import type { FlyingTilesMode, FlyingTilesSettings } from './flying-tiles.type';

const HOLLOW_MARK = '#';

const DESIGN_MODES: readonly FlyingTilesMode[] = ['one', 'set', 'random'];

const FLYING_TILES_DEFAULTS: FlyingTilesSettings = {
  flyingTilesMode: 'vanilla',
  flyingTileDesign: 'triforce',
  flyingTileSet: ['triforce', 'shield', 'cucco'],
};

export { DESIGN_MODES, FLYING_TILES_DEFAULTS, HOLLOW_MARK };
