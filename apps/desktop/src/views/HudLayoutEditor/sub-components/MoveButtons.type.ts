/* @layer renderer-components @kind types */
interface MoveButtonsProps {
  index: number;
  count: number;
  onMove: (to: number) => void;
  onRemove?: () => void;
}

export type { MoveButtonsProps };
