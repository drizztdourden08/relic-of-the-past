/* @layer shared-asset-extraction @kind logic */
import { chamberOf } from './chamber-of';
import type { SideChamber } from './second-cartridge-chambers.type';

const fromChamber = <T>(roomId: number, read: (chamber: SideChamber) => T): T | undefined => {
  const chamber = chamberOf(roomId);
  return chamber && read(chamber);
};

export { fromChamber };
