/* @layer bridge-wasm @kind logic */
import { QUAD_STRIP } from '../../shadow-casting/gl-passes';
import { createTexture } from '../../webgl/gl-helpers';
import { closeWaterGl } from './close-water-gl';
import { drawSurface } from './draw-surface';
import { openWaterGl } from './open-water-gl';
import type { WaterRenderer } from './water-renderer.type';

const createWaterRenderer = (canvas: HTMLCanvasElement): WaterRenderer | null => {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(QUAD_STRIP), gl.STATIC_DRAW);
  const water = openWaterGl(gl, quad);
  if (!water) return null;
  const drawn = createTexture(gl), mask = createTexture(gl, gl.NEAREST);
  return {
    setEffects: (effects) => { water.effects = effects; },
    resize: (width, height) => {
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
    },
    render: (picture, scene) => {
      if (gl.isContextLost()) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, drawn);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.bindTexture(gl.TEXTURE_2D, mask);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8UI, scene.mask.width, scene.mask.height, 0, gl.RG_INTEGER, gl.UNSIGNED_BYTE, scene.mask.data);
      const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
      drawSurface(water, { scene, pass: water.surface, target, picture: drawn, mask, isScreen: true, strength: 1 });
    },
    dispose: () => {
      closeWaterGl(water);
      for (const texture of [drawn, mask]) gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
    },
  };
};

export { createWaterRenderer };
