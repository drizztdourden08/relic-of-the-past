/* @layer shared-together @kind logic */
import { POSE_BLOCK_BYTES } from './pose.constants';
import type { Pose } from './pose.type';
import { writePose } from './write-pose';

/** The pose in the fixed size the core takes. */
const poseBlock = (pose: Pose): Uint8Array<ArrayBuffer> => {
  const block = new Uint8Array(POSE_BLOCK_BYTES);
  block.set(writePose(pose));
  return block;
};

export { poseBlock };
