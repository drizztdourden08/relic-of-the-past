/* @layer shared-game @kind constants */
import type { RegionId } from '@rotp/game-data';
import type { LogicTrickId } from '../../tricks/trick-logic.type';

const MAZE_REGION: RegionId = 'region-012';

const MAZE_CLIP = 'Kakariko Cliff Clip to Maze Race';

const MAZE_CLIP_TRICK: LogicTrickId = 'desert-clip';

const MAZE_DOOR = 'Two Brothers House (West)';

export { MAZE_CLIP, MAZE_CLIP_TRICK, MAZE_DOOR, MAZE_REGION };
