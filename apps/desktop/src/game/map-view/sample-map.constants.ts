/* @layer renderer-lib @kind constants */
import type { MapPose } from '@app/compounds/HudMap';

const SAMPLE_DUNGEON = 'eastern-palace';

const SAMPLE_ROOM = { here: 201, lastUnseen: 169 };

const SAMPLE_ENTRANCE = 8;

const SAMPLE_SPOT: MapPose = { x: 160, y: 308, turn: 0 };

export { SAMPLE_DUNGEON, SAMPLE_ENTRANCE, SAMPLE_ROOM, SAMPLE_SPOT };
