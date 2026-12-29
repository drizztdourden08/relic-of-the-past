/* @layer shared-game @kind logic */
import { START_SPOT_PREFIX } from './start-spots.constants';
import type { SlotKey } from '../location-key.type';
import type { StartGear } from './start-of-game.type';

const startSpotsOf = ({ items }: StartGear): SlotKey[] => items.map((_item, index): SlotKey => `${START_SPOT_PREFIX}${index + 1}`);

export { startSpotsOf };
