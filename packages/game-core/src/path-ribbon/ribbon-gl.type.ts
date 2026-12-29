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

interface MaskPicture {
  unit: number;
  texture: WebGLTexture;
  width: number;
  height: number;
  bytes: Uint8Array;
}

export type { MaskPicture, MeshBuffers, MeshStore, RibbonGround, RibbonUniform, RibbonUniforms };
