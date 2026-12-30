/* @layer renderer-app @kind types */
interface TouchControlsState {
  editing: boolean;
  menuOpen: boolean;
  covers: number;
  dressed: readonly string[];
  setEditing: (editing: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  addCover: () => () => void;
  setDressed: (dressed: readonly string[]) => void;
}

export type { TouchControlsState };
