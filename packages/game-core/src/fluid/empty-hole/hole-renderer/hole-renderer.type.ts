/* @layer bridge-wasm @kind types */
import type { GlPass } from '../../../shadow-casting/gl-passes';
import type { FrameMask, PlainPicture } from '../../../shadow-casting/renderer';
import type { HoleRoom } from '../hole-mask';
import type { HoleMood } from '../hole-moods';

interface FloorBelow {
  pixels: Uint8Array;
  x: number;
  y: number;
  serial: number;
}

interface HoleScene {
  room: HoleRoom;
  mood: HoleMood;
  mask: FrameMask;
  palette: Uint16Array;
  corner: readonly [x: number, y: number];
  drawnBox: readonly [left: number, top: number, right: number, bottom: number];
  camera: readonly [x: number, y: number];
  bright: number;
  shown: number;
  quarters: readonly [upperLeft: number, upperRight: number, lowerLeft: number, lowerRight: number];
  step: number;
  below: FloorBelow | null;
}

interface HoleRenderer {
  render: (picture: HTMLCanvasElement | PlainPicture, scene: HoleScene) => boolean;
  dispose: () => void;
}

type HoleTextures = Record<'picture' | 'mask' | 'far' | 'wall' | 'palette' | 'below', WebGLTexture>;

interface HoleGl {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  pass: GlPass;
  textures: HoleTextures;
}

interface ShownHoles {
  room: HoleRoom | null;
  below: number;
}

export type { FloorBelow, HoleGl, HoleRenderer, HoleScene, HoleTextures, ShownHoles };
