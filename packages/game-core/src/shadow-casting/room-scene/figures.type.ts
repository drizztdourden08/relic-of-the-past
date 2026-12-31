/* @layer bridge-wasm @kind types */
interface PotKind {
  below: number;
  aroundAt: readonly number[];
  hasPlate: boolean;
  hasPot: boolean;
}

interface StatueKind {
  half: readonly number[];
  left: readonly number[];
}

interface PartSize {
  width: number;
  height: number;
}

interface Figure extends PartSize {
  cell: number;
  parts: Uint8Array;
  tall: number;
}

type PixelsAt = (cell: number, size: PartSize) => Uint8Array;

interface PlateLook {
  hasPlate: boolean;
  around: ReadonlySet<number>;
}

export type { Figure, PartSize, PixelsAt, PlateLook, PotKind, StatueKind };
