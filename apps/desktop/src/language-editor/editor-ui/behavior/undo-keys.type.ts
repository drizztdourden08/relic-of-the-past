/* @layer renderer-components @kind types */
type UndoKeysParams = {
  disabled: boolean;
  onUndo: () => void;
  onRedo: () => void;
};

export type { UndoKeysParams };
