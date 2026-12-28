/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord, TargetPose } from '@rotp/game-data';
import { FALLBACK_STEP_FRAMES } from '../SpriteStudio.constants';

type TimelineFrame = { pose: TargetPose; frames: number };

const timelineFrames = (target: SpriteTargetRecord, animationId: string | null): TimelineFrame[] => {
  const animation = target.animations.find((candidate) => candidate.id === animationId);
  if (!animation) return target.poses.map((pose) => ({ pose, frames: FALLBACK_STEP_FRAMES }));
  return animation.steps.flatMap((step) => {
    const pose = target.poses.find((candidate) => candidate.id === step.pose);
    return pose ? [{ pose, frames: step.frames }] : [];
  });
};

export { timelineFrames };
