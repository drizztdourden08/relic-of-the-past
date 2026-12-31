/* @layer bridge-wasm @kind logic */
import { SURFACE_BYTES } from '../ground-surfaces';
import { createTexture } from '../../webgl/gl-helpers';
import { numberTexture } from '../../hd-water/water-field';
import { fitLayer } from '../../shadow-casting/gl-passes';
import type { Layer } from '../../shadow-casting/gl-passes';
import type { GroundKinds } from '../ground-kinds';
import type { GroundBake } from './ground-bake.type';

const surfaceTexture = (gl: WebGL2RenderingContext, { width, height, surface: { bytes } }: GroundKinds): WebGLTexture => {
  const texture = createTexture(gl, gl.NEAREST);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, SURFACE_BYTES);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8UI, width, height, 0, gl.RGBA_INTEGER, gl.UNSIGNED_BYTE, bytes);
  return texture;
};

const openBake = (gl: WebGL2RenderingContext, ground: GroundKinds): GroundBake => {
  const { width, height, kinds, clean } = ground, entries = numberTexture(gl, { data: ground.entries, width, height });
  const layer = (): Layer => fitLayer(gl, null, width, height), wall = (): Layer => (ground.surface.parts.hasWalls ? layer() : fitLayer(gl, null, 1, 1));
  return {
    width, height,
    kinds: numberTexture(gl, { data: kinds, width, height }), entries,
    clean: numberTexture(gl, { data: clean, width, height }),
    wallInks: ground.wallInks === ground.entries ? entries : numberTexture(gl, { data: ground.wallInks, width, height }),
    surface: surfaceTexture(gl, ground), hasSand: ground.surface.hasSand, parts: ground.surface.parts, isRoom: ground.surface.floors !== null, hasSpikes: ground.hasSpikes,
    layers: { kind: layer(), field: layer(), land: layer(), close: layer(), rock: wall(), bent: wall(), baked: layer(), under: layer() },
  };
};

export { openBake };
