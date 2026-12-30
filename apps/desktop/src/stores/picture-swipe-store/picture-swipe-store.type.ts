/* @layer renderer-stores @kind types */
type ShownPicture = 'improved' | 'original';

interface SwipeWord {
  says: ShownPicture | 'nothing-on';
  nth: number;
}

interface PictureSwipeStore {
  target: ShownPicture;
  isMoving: boolean;
  hasRest: boolean;
  word: SwipeWord | null;
  turn: () => void;
  settle: () => void;
  sayNothingOn: () => void;
  reset: () => void;
}

export type { PictureSwipeStore, ShownPicture, SwipeWord };
