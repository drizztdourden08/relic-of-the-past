/* @layer bridge-wasm @kind types */
interface PlanHintLine {
  vanillaId: number;
  index: number;
  room?: number;
}

interface HintMessageArm {
  vanillaId: number;
  messageId: number;
  room?: number;
}

export type { HintMessageArm, PlanHintLine };
