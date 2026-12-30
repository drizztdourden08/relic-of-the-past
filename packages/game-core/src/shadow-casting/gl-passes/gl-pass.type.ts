/* @layer bridge-wasm @kind types */
interface PassTarget {
  framebuffer: WebGLFramebuffer | null;
  width: number;
  height: number;
}

type Box = readonly [left: number, top: number, right: number, bottom: number];

interface PassRun {
  target: PassTarget;
  box: Box;
  isFlipped?: boolean;
  scissor?: readonly [x: number, y: number, width: number, height: number];
  textures: Record<string, WebGLTexture>;
  floats?: Record<string, number>;
  vectors?: Record<string, readonly number[]>;
  ints?: Record<string, number>;
  uints?: Record<string, number>;
  lists?: Record<string, Float32Array>;
}

interface GlPass {
  run: (options: PassRun) => void;
  dispose: () => void;
}

interface Layer extends PassTarget {
  texture: WebGLTexture;
}

type PictureKind = 'small' | 'final' | 'light';

type Place = (name: string) => WebGLUniformLocation | null;

export type { Box, GlPass, Layer, PassRun, PassTarget, PictureKind, Place };
