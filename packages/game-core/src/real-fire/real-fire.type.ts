/* @layer bridge-wasm @kind types */
type FireTone = readonly [red: number, green: number, blue: number];
type FireBox = readonly [left: number, top: number, right: number, bottom: number];
type FireCover = 'none' | 'pot' | 'wood' | 'coals' | 'cage';
type FireWay = 'up' | 'right' | 'down' | 'left';

interface FireShape {
  halfWidth: number;
  height: number;
  smoke: number;
  sparks: number;
  cover: FireCover;
}

interface FireSpot {
  id: string;
  beat: string;
  x: number;
  y: number;
  way: FireWay;
  shape: FireShape;
  boxes: readonly FireBox[];
  bed: FireBox | null;
  foot: number;
  hot: FireTone;
  warm: FireTone;
}

interface BurningFire {
  spot: FireSpot;
  size: number;
}

interface FireKeeper {
  light: (spots: readonly FireSpot[], isAtOnce: boolean) => void;
  tick: (time: number) => readonly BurningFire[];
}

interface FlameTile {
  number: number;
  x: number;
  y: number;
  isMirrored: boolean;
  isFlipped: boolean;
  palette: number;
}

export type { BurningFire, FireCover, FireKeeper, FireShape, FireSpot, FireTone, FireWay, FlameTile };
