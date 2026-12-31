/* @layer bridge-wasm @kind types */
interface FBO {
  framebuffer: WebGLFramebuffer;
  texture: WebGLTexture;
}

interface DrawQuadOptions {
  mode?: number;
  count?: number;
}

interface OnNeed<T> {
  get: () => T;
  known: () => T | null;
}

export type { DrawQuadOptions, FBO, OnNeed };
