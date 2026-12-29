/* @layer shared-asset-extraction @kind logic */
import type { SideChamber } from './second-cartridge-chambers.type';
import { SIDE_CHAMBERS } from './side-chambers.constants';

const chamberOf = (roomId: number): SideChamber | undefined => SIDE_CHAMBERS.find(({ id }) => id === roomId);

export { chamberOf };
