/* @layer renderer-components @kind types */
interface StageRulerProps {
  axis: 'x' | 'y';
  length: number;
  scale: number;
  origin: number;
  mark: { from: number; size: number } | null;
}

export type { StageRulerProps };
