/* @layer renderer-components @kind types */
interface ScrubLabelProps {
  text: string;
  isLive: boolean;
  onStep: (steps: number) => void;
}

export type { ScrubLabelProps };
