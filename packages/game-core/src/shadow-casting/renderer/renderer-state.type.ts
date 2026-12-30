/* @layer bridge-wasm @kind types */
import type { Doors } from '../doors';
import type { ShadowPicks } from './frame-light.type';
import type { Dust, FrameLayers, Passes, SceneSlot, ShadowQuality } from './renderer.type';

interface Renderer {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  dust: Dust;
  passes: Passes;
  doors: Doors;
  slots: SceneSlot[];
  picture: WebGLTexture;
  mask: WebGLTexture;
  plain: WebGLTexture;
  layers: FrameLayers;
  quality: ShadowQuality;
  picks: ShadowPicks[];
}

export type { Renderer };
