/* @layer shared-asset-extraction @kind logic */
import { inRoom } from './in-room';
import { CHEST_OBJECT, POT_OBJECT } from './second-cartridge-chambers.constants';
import type { PlacedObject, SideChamber } from './second-cartridge-chambers.type';

const chamberObjects = ({ origin, chest, pots }: SideChamber): PlacedObject[] => [
  { ...inRoom(origin, chest), id: CHEST_OBJECT },
  ...pots.map(pot => ({ ...inRoom(origin, pot), id: POT_OBJECT })),
];

export { chamberObjects };
