/* @layer bridge-wasm @kind types */
type CaptureResolve = (blob: Blob | null) => void;

type PictureLayers = () => readonly HTMLCanvasElement[];

interface KeptPicture {
  canvas: HTMLCanvasElement;
  pen: CanvasRenderingContext2D;
  frame: number;
}

interface CaptureState {
  pending: CaptureResolve | null;
  pendingTimer: ReturnType<typeof setTimeout> | null;
  base: KeptPicture | null;
  layers: PictureLayers | null;
}

export type { CaptureResolve, CaptureState, KeptPicture, PictureLayers };
