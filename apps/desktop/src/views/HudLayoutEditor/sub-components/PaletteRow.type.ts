/* @layer renderer-components @kind types */
interface PaletteRowProps {
  name: string;
  color: string;
  taken: readonly string[];
  onChange: (color: string) => void;
  onRename: (name: string) => void;
  onRemove: () => void;
}

export type { PaletteRowProps };
