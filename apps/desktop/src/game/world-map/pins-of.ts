/* @layer renderer-lib @kind logic */
import type { WorldMapPin } from '@rotp/features';
import type { WorldPin } from '@app/compounds/HudWorldMap';
import { PIN_COLOUR } from './world-page.constants';

const pinsOf = (pins: readonly WorldMapPin[], shown: WorldMapPin['side']): WorldPin[] => pins
  .filter(({ side }) => side === shown)
  .map(({ x, y }) => ({ id: `${x}:${y}`, x, y, colour: PIN_COLOUR }));

export { pinsOf };
