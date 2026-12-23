/* @layer renderer-components @kind types */
import type { PaletteColors } from '@app/hud-layout-editing/palette';

interface PaletteSelectProps {
  label: string;
  value: string;
  palette: PaletteColors;
  disabled?: boolean;
  onChange: (next: string) => void;
}

export type { PaletteSelectProps };
