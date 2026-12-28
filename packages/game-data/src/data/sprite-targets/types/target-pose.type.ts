/* @layer shared-game @kind types */
type PosePart = { cell: string; x: number; y: number; size: 8 | 16; flipX?: true; flipY?: true };

type TargetPose = { id: string; label: string; parts: PosePart[] };

type AnimationStep = { pose: string; frames: number };

type TargetAnimation = { id: string; label: string; steps: AnimationStep[] };

export type { AnimationStep, PosePart, TargetAnimation, TargetPose };
