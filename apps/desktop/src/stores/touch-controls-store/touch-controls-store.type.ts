/* @layer renderer-app @kind types */
interface TouchControlsState {
  editing: boolean;
  menuOpen: boolean;
  covered: boolean;
  dressed: readonly string[];
  setEditing: (editing: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setCovered: (covered: boolean) => void;
  setDressed: (dressed: readonly string[]) => void;
}

export type { TouchControlsState };
