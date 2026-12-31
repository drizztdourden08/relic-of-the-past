/* @layer bridge-wasm @kind types */
interface WorkStep {
  at: number;
  needs: readonly string[];
}

interface LegWork {
  steps: readonly WorkStep[];
  needs: readonly string[];
}

export type { LegWork };
