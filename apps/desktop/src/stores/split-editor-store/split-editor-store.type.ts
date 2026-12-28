/* @layer renderer-stores @kind types */
interface SplitEditorStore {
  open: boolean;
  show: () => void;
  hide: () => void;
}

export type { SplitEditorStore };
