/* @layer renderer-components @kind types */
interface PicturePull {
  paint: ((time: number) => void) | null;
  asked: number;
  painted: number;
  frame: number;
}

export type { PicturePull };
