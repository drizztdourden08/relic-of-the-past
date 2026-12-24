/* @layer shared-game @kind types */
import type { DarkRoomSetting } from '@rotp/game-core';
import type { StoryGateSetting } from '../world/story-gates/story-gate.type';
import type { Placement } from '../world/fill/placement.type';
import type { World, WorldOptions } from '../world/world.type';

interface NormalPlacementParams {
  storyGates?: StoryGateSetting;
  world?: Partial<WorldOptions>;
}

interface NormalStatsParams {
  darkRooms: DarkRoomSetting;
  storyGates: StoryGateSetting | undefined;
  locationCount: number;
  sphereCount: number;
}

interface NormalPlayWorld {
  world: World;
  contents: Placement['locations'];
}

type DungeonItemField = 'smallKey' | 'bigKey' | 'map' | 'compass';

export type { DungeonItemField, NormalPlacementParams, NormalPlayWorld, NormalStatsParams };
