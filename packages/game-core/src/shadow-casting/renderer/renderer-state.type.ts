/* @layer bridge-wasm @kind types */
import type { FirePass } from '../../real-fire';
import type { BladePass } from '../../sword-glow';
import type { Doors } from '../doors';
import type { LightScene } from '../height-scene';
import type { ShadowPicks } from './frame-light.type';
import type { Passes } from './passes.type';
import type { Dust, FrameLayers, SceneSlot, ShadowQuality } from './renderer.type';

interface Renderer {
  gl: WebGL2RenderingContext;
  quad: WebGLBuffer;
  dust: Dust;
  passes: Passes;
  doors: Doors;
  fire: FirePass | null;
  blade: BladePass | null;
  slots: SceneSlot[];
  ahead: LightScene | null;
  meetsFrom: number | null;
  picture: WebGLTexture;
  mask: WebGLTexture;
  plain: WebGLTexture;
  layers: FrameLayers;
  quality: ShadowQuality;
  picks: ShadowPicks[];
}

export type { Renderer };
