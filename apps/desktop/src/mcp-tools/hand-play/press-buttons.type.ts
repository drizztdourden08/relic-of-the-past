/* @layer renderer-app @kind types */
interface PressPlay {
  frames: number;
  then: number;
}

type PressRun = { error: string } | { mask: number; frames: number; idleFrames: number; left: PressPlay };

export type { PressPlay, PressRun };
