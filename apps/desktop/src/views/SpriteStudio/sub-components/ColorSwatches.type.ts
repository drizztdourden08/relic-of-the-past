/* @layer renderer-components @kind types */
type ColorSwatchesProps = {
  row: readonly string[];
  selected: number;
  labelOf: (index: number) => string;
  isUsable: (index: number) => boolean;
  onPick: (index: number) => void;
};

export type { ColorSwatchesProps };
