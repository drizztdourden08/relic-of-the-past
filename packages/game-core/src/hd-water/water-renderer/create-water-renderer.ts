/* @layer bridge-wasm @kind logic */
import { createPass, QUAD_STRIP } from '../../shadow-casting/gl-passes';
import { createTexture } from '../../webgl/gl-helpers';
import { bakeField, createFieldPasses, dropField } from '../water-field';
import { SURFACE_FRAG } from '../water-shaders';
import { drawSurface } from './draw-surface';
import type { WaterGl, WaterRenderer } from './water-renderer.type';

const openWaterGl = (canvas: HTMLCanvasElement): WaterGl | null => {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(QUAD_STRIP), gl.STATIC_DRAW);
  const bakes = createFieldPasses(gl, quad), surface = createPass(gl, quad, SURFACE_FRAG);
  if (!bakes || !surface) return null;
  return { gl, quad, bakes, surface, picture: createTexture(gl), mask: createTexture(gl, gl.NEAREST), entries: createTexture(gl, gl.NEAREST) };
};

const createWaterRenderer = (canvas: HTMLCanvasElement): WaterRenderer | null => {
  const water = openWaterGl(canvas);
  if (!water) return null;
  const { gl, quad, bakes, surface, picture, mask, entries } = water;
  return {
    bake: (ground) => bakeField(gl, bakes, ground),
    drop: (field) => dropField(gl, field),
    resize: (width, height) => {
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
    },
    render: (frame) => { if (!gl.isContextLost()) drawSurface(water, frame); },
    dispose: () => {
      for (const pass of [...Object.values(bakes), surface]) pass.dispose();
      for (const texture of [picture, mask, entries]) gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
    },
  };
};

export { createWaterRenderer };
