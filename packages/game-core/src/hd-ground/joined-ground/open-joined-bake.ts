/* @layer bridge-wasm @kind logic */
import { createLayer } from '../../shadow-casting/gl-passes';
import type { Layer } from '../../shadow-casting/gl-passes';
import type { Rect } from '../../shadow-casting/joined-land';
import type { GroundBake } from '../ground-bake';
import type { GroundParts } from '../ground-surfaces';
import { emptyNumbers } from './empty-numbers';

const openJoinedBake = (gl: WebGL2RenderingContext, { left, top, right, bottom }: Rect, parts: GroundParts, isRoom: boolean): GroundBake => {
  const width = right - left, height = bottom - top;
  const layer = (): Layer => createLayer(gl, width, height), wall = (): Layer => (parts.hasWalls ? layer() : createLayer(gl, 1, 1)), numbers = (isWide = false): WebGLTexture => emptyNumbers(gl, { width, height, isWide });
  return {
    width, height, kinds: numbers(), entries: numbers(), clean: numbers(), wallInks: numbers(), surface: numbers(true), hasSand: false, hasSpikes: false, isRoom, parts,
    layers: { kind: layer(), field: layer(), land: layer(), close: layer(), rock: wall(), bent: wall(), baked: layer(), under: layer() },
  };
};

export { openJoinedBake };
