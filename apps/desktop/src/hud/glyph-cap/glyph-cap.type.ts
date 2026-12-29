/* @layer renderer-lib @kind types */
interface CapLook {
  color: string;
  letterColor: string;
  letterEdge: string;
  letterSize: number;
  letterX: number;
  letterY: number;
  edge?: string;
  edgeWidth: number;
  light: number;
  shade: number;
  pressed: number;
}

interface CapPicture {
  src: string;
  image: HTMLImageElement;
  box: { x: number; y: number; w: number; h: number };
  takesColor: boolean;
}

interface CapShape {
  size: number;
  body: Float32Array;
  letter: Float32Array;
  depth: Float32Array;
  reach: number;
}

type Rgb = readonly [number, number, number];

export type { CapLook, CapPicture, CapShape, Rgb };
