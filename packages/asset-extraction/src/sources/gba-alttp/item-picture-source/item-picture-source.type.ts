/* @layer shared-asset-extraction @kind types */
type RecoloredItem = {
  box: number;
  files: readonly string[];
  words: readonly [number, number, number, number];
};

type ItemPicture = {
  colors: number[];
  cells: Uint8Array[];
};

export type { ItemPicture, RecoloredItem };
