/* @layer bridge-wasm @kind types */
import type { RIBBON_UNIFORMS } from './ribbon-gl.constants';
import type { RibbonMesh } from './path-ribbon.type';

type RibbonUniform = (typeof RIBBON_UNIFORMS)[number];

type RibbonUniforms = Readonly<Record<RibbonUniform, WebGLUniformLocation | null>>;

interface MeshBuffers {
  vertices: WebGLBuffer | null;
  indices: WebGLBuffer | null;
}

interface MeshStore {
  bind: (mesh: RibbonMesh) => void;
  keepOnly: (meshes: readonly RibbonMesh[]) => void;
}

interface RibbonGround {
  side: number;
  x: number;
  y: number;
}

interface RibbonMasks {
  ground: RibbonGround;
  hasLayers: boolean;
}

interface MaskPicture {
  unit: number;
  texture: WebGLTexture;
  width: number;
  height: number;
  bytes: Uint8Array;
  isPaired?: boolean;
}

export type { MaskPicture, MeshBuffers, MeshStore, RibbonMasks, RibbonUniforms };
