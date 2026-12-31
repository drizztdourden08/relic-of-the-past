/* @layer shared-game @kind logic */
import { SWORD_TECHNIQUE_ITEM, SWORD_TECHNIQUE_NAME, SWORD_TECHNIQUE_RECEIVE_ID } from './sword-technique.constants';

const swordTechniqueReceiveIdOf = (itemIdOrName: string): number | undefined =>
  (itemIdOrName === SWORD_TECHNIQUE_ITEM || itemIdOrName === SWORD_TECHNIQUE_NAME ? SWORD_TECHNIQUE_RECEIVE_ID : undefined);

export { swordTechniqueReceiveIdOf };
