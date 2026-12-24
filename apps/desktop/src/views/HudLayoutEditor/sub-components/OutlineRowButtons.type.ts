/* @layer renderer-components @kind types */
import type { NodeMarks } from '@app/hud-layout-editing/node-marks';

interface OutlineRowButtonsProps {
  id: string;
  title: string;
  marks: NodeMarks;
  onRemove?: () => void;
}

export type { OutlineRowButtonsProps };
