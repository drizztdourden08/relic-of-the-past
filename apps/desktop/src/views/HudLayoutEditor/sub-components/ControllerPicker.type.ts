/* @layer renderer-components @kind types */
import type { PreviewController } from '@app/hud-layout-editing/sample-pads';

interface ControllerPickerProps {
  value: PreviewController;
  onChange: (controller: PreviewController) => void;
}

export type { ControllerPickerProps };
