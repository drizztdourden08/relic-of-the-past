/* @layer shared-asset-extraction @kind constants */
import { CARVING_ENTITY_TYPE, CARVING_ROOM } from './carvings.constants';
import { LUMBERJACK_ENTITY_TYPE, LUMBERJACK_ROOM } from './lumberjack.constants';

const QUEST_ROOMS = [
  { room: LUMBERJACK_ROOM, hostedTypes: [LUMBERJACK_ENTITY_TYPE] },
  { room: CARVING_ROOM, hostedTypes: [CARVING_ENTITY_TYPE] },
] as const;

export { QUEST_ROOMS };
