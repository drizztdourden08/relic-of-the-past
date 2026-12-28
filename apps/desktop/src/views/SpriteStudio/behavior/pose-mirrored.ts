/* @layer renderer-components @kind logic */
import type { TargetPose } from '@rotp/game-data';

const poseMirrored = ({ parts }: TargetPose): boolean => parts.length > 0 && parts.every((part) => part.flipX ?? false);

export { poseMirrored };
