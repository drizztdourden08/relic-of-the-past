/* @layer bridge-wasm @kind types */
import type { GroundBake } from '../ground-bake';
import type { JoinedGround } from '../joined-ground';

interface JoinedLayers extends JoinedGround {
  bake: GroundBake;
  living: WebGLTexture | null;
}

export type { JoinedLayers };
