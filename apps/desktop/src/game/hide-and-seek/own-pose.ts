/* @layer bridge-wasm @kind logic */
import { wasmGetPlayerPose } from '@rotp/game-core';
import { readPose } from '@rotp/play-together';
import type { Pose } from '@rotp/play-together';

const ownPose = (): Pose | null => {
  const block = wasmGetPlayerPose();
  return block === null ? null : readPose(block);
};

export { ownPose };
