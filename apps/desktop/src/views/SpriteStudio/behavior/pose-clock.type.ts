/* @layer renderer-components @kind types */
type ClockSpeed = 'game' | 'half';

type ClockFrame = { pose: { id: string }; frames: number };

type PoseClockParams = { frames: readonly ClockFrame[]; poseId: string | undefined; onPose: (poseId: string) => void };

export type { ClockSpeed, PoseClockParams };
