/* @layer bridge-wasm @kind logic */
import { screenQuad } from '../../hd-water/water-renderer/screen-quad';
import { createPass } from '../../shadow-casting/gl-passes';
import { createTexture } from '../../webgl/gl-helpers';
import { createBakeKeeper, createGroundPasses } from '../ground-bake';
import { SHOW_FRAG, SPIKE_FRAG, VEIL_FRAG } from '../ground-shaders';
import type { GroundGl } from './ground-renderer.type';
import { createJoinedBake } from '../joined-ground';
import { openBlades } from './open-blades';
import { openLiving } from './open-living';

const openGroundGl = (canvas: HTMLCanvasElement): GroundGl | null => {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true });
  if (!gl) return null;
  const quad = screenQuad(gl), passes = createGroundPasses(gl, quad), show = createPass(gl, quad, SHOW_FRAG), spikes = createPass(gl, quad, SPIKE_FRAG), veil = createPass(gl, quad, VEIL_FRAG), blades = openBlades(gl, quad);
  if (!passes || !show || !spikes || !veil || !blades) return null;
  const plain = (): WebGLTexture => createTexture(gl, gl.NEAREST);
  return { gl, quad, show, spikes, veil, blades, keeper: createBakeKeeper(gl, passes), joined: createJoinedBake(gl, passes), joinedRooms: createJoinedBake(gl, passes), living: openLiving(gl, quad), textures: { picture: plain(), mask: plain(), entries: plain(), palette: plain(), tones: plain() } };
};

export { openGroundGl };
