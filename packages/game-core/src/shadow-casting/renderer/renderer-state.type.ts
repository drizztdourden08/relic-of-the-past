/* @layer bridge-wasm @kind types */
import type { BladePass } from '../../sword-glow';
import type { Doors } from '../doors';
import type { ShadowPicks } from './frame-light.type';
import type { Dust, FrameLayers, Passes, SceneSlot, ShadowQuality } from './renderer.type';

interface Renderer {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  dust: Dust;
  passes: Passes;
  doors: Doors;
  blade: BladePass | null;
  slots: SceneSlot[];
  picture: WebGLTexture;
  mask: WebGLTexture;
  plain: WebGLTexture;
  layers: FrameLayers;
  quality: ShadowQuality;
  picks: ShadowPicks[];
}

export type { Renderer };
