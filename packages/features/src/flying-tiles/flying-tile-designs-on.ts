/* @layer shared-features @kind logic */
import { DESIGN_MODES } from './flying-tiles.constants';
import type { FlyingTilesSettings } from './flying-tiles.type';

const flyingTileDesignsOn = ({ flyingTilesMode }: FlyingTilesSettings): boolean => DESIGN_MODES.includes(flyingTilesMode);

export { flyingTileDesignsOn };
