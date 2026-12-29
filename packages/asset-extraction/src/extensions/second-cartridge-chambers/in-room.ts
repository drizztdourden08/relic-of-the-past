/* @layer shared-asset-extraction @kind logic */
import type { CellPosition } from './second-cartridge-chambers.type';

const inRoom = <T extends CellPosition>(origin: CellPosition, place: T): T => (
  { ...place, x: origin.x + place.x, y: origin.y + place.y }
);

export { inRoom };
