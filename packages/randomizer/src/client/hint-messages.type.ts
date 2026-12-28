/* @layer bridge-wasm @kind types */
interface PlanHintLine {
  vanillaId: number;
  index: number;
}

interface HintMessageArm {
  vanillaId: number;
  messageId: number;
}

export type { HintMessageArm, PlanHintLine };
