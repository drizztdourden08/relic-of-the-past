/* @layer package @kind types */
import type { PicturePiece } from '../picture/picture.type';

interface GamePicture {
  data: Uint8Array;
  pitch: number;
  width: number;
  height: number;
}

interface PieceRequestToWrite {
  picture: GamePicture;
  cut: PicturePiece;
  round: number;
  step: number;
}

interface PieceHead {
  round: number;
  step: number;
  width: number;
  height: number;
  colours: number;
}

interface DrawnPiece {
  round: number;
  step: number;
  width: number;
  height: number;
  pixels: Uint8ClampedArray<ArrayBuffer>;
}

interface FewColours {
  palette: readonly number[];
  marks: Uint8Array;
}

export type { DrawnPiece, FewColours, GamePicture, PieceHead, PieceRequestToWrite };
