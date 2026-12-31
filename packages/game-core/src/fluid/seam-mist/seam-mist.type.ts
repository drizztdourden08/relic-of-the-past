/* @layer bridge-wasm @kind types */
type TellDrift = (right: number, down: number) => void;

interface SeamMist {
  step: (time: number) => void;
}

export type { SeamMist, TellDrift };
