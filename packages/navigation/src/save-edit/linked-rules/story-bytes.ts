/* @layer bridge-wasm @kind logic */
import type { StoryBytes } from './linked-rule.type';
import { DARK_WORLD_OFFSET, STORY_OFFSET } from './linked-rules.constants';
import {
  FLAGS_OFFSET, FOLLOWER_OFFSET, NEW_FILE_STEP, OLD_MAN_FOLLOWER, START_OFFSET, UNCLE_LEFT, ZELDA_FOLLOWER,
} from './story-state.constants';

const storyBytes = (block: Uint8Array): StoryBytes => {
  const [step = 0, flags = 0] = block.subarray(STORY_OFFSET, FLAGS_OFFSET + 1);
  const [follower = 0, followerHigh = 0] = block.subarray(FOLLOWER_OFFSET, FOLLOWER_OFFSET + 2);
  const uncleHome = (flags & UNCLE_LEFT) === 0;
  return {
    step,
    flags,
    start: block[START_OFFSET] ?? 0,
    dark: block[DARK_WORLD_OFFSET] ?? 0,
    uncleHome,
    asleep: uncleHome && step === NEW_FILE_STEP,
    withZelda: follower === ZELDA_FOLLOWER,
    withOldMan: follower === OLD_MAN_FOLLOWER && followerHigh === 0,
  };
};

export { storyBytes };
