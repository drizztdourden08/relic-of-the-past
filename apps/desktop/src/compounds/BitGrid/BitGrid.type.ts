/* @layer renderer-components @kind types */
interface BitGridProps {
  label: string;
  /** How many bits the value holds: 8 for a byte, 16 for a word. */
  bits: number;
  value: number;
  /** The value before the edits; a bit that differs from it is marked. */
  base: number;
  readOnly?: boolean;
  labelOf: (mask: number) => string;
  /** True for a bit a record names; it is drawn apart from the generic ones. */
  owned?: (mask: number) => boolean;
  onToggle: (mask: number) => void;
}

export type { BitGridProps };
