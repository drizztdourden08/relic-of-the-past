/* @layer renderer-app @kind types */
interface TouchTaps {
  holds: (x: number, y: number, isOnButton: boolean) => boolean;
  tap: (x: number, y: number) => void;
}

interface TouchControlsState {
  editing: boolean;
  menuOpen: boolean;
  covers: number;
  dressed: readonly string[];
  taps: TouchTaps | null;
  setEditing: (editing: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  addCover: () => () => void;
  setDressed: (dressed: readonly string[]) => void;
  setTaps: (taps: TouchTaps | null) => void;
}

export type { TouchControlsState };
