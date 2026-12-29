/* @layer bridge-wasm @kind types */
import type { HideGame, HidingFault, PicturePiece, PicturePoint, RoundState, Spot } from '@rotp/play-modes';
import type { Pose } from '@rotp/play-together';

interface VisiblePart {
  part: PicturePiece;
  link: PicturePoint | null;
}

type HidingNow = Extract<RoundState, { kind: 'hiding' }>;

type SeekingNow = Extract<RoundState, { kind: 'seeking' }>;

interface PieceTurn {
  game: HideGame;
  round: SeekingNow;
  step: number;
}

interface HiderTurn {
  game: HideGame;
  pose: Pose;
  at: number;
}

interface GoodGround {
  spot: Spot;
  entrance: number;
  screenId: string | null;
}

interface GroundCheck {
  fault: HidingFault | null;
  screenId: string | null;
}

export type { GoodGround, GroundCheck, HiderTurn, HidingNow, PieceTurn, SeekingNow, VisiblePart };
