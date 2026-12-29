/* @layer package @kind types */
interface PictureSize {
  width: number;
  height: number;
}

interface PicturePoint {
  x: number;
  y: number;
}

interface PictureSpot {
  across: number;
  down: number;
}

interface PicturePiece extends PicturePoint, PictureSize {}

export type { PicturePiece, PicturePoint, PictureSize, PictureSpot };
