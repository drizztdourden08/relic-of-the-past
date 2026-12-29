/* @layer package @kind types */
import type { HideRules } from '../rules/hide-rules.type';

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

interface PieceRequest {
  rules: Pick<HideRules, 'picture'>;
  step: number;
  screen: PictureSize;
  spot: PictureSpot;
  link: PicturePoint | null;
}

type Warmth = 'warmer' | 'colder' | 'same';

export type { PicturePiece, PicturePoint, PictureSize, PictureSpot, PieceRequest, Warmth };
