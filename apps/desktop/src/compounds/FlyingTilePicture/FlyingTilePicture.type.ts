/* @layer renderer-components @kind types */
interface FlyingTileMark {
  x: number;
  y: number;
}

interface FlyingTilePictureProps {
  cells: readonly FlyingTileMark[];
  className?: string;
}

export type { FlyingTileMark, FlyingTilePictureProps };
