/* @layer renderer-components @kind types */
import type { DrawnPiece } from '@rotp/play-modes';

interface PieceFeed {
  now: () => DrawnPiece | null;
  subscribe: (listener: () => void) => () => void;
}

interface HiderPictureProps {
  feed: PieceFeed;
  label: string;
}

export type { HiderPictureProps };
