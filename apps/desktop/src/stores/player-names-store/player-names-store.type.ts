/* @layer renderer-stores @kind types */
interface PlayerName {
  id: string;
  name: string;
  isBusy: boolean;
}

interface PlayerNamesState {
  isShown: boolean;
  names: readonly PlayerName[];
  setShown: (isShown: boolean) => void;
  setNames: (names: readonly PlayerName[]) => void;
}

export type { PlayerName, PlayerNamesState };
