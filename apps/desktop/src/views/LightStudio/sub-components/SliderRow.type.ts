/* @layer renderer-components @kind types */
interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}

export type { SliderRowProps };
