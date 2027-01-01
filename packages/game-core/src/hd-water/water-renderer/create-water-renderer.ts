/* @layer bridge-wasm @kind logic */
import { createLandEnd, isPastShown } from '../../land-end';
import { fitLayer } from '../../shadow-casting/gl-passes';
import type { Layer } from '../../shadow-casting/gl-passes';
import { createTexture, destroyFBO } from '../../webgl/gl-helpers';
import { closeWaterGl } from './close-water-gl';
import { fieldsOf } from './fields-of';
import { drawSurface } from './draw-surface';
import { openWaterGl } from './open-water-gl';
import { screenQuad } from './screen-quad';
import { uploadPicture } from './upload-picture';
import type { WaterRenderer } from './water-renderer.type';

const createWaterRenderer = (canvas: HTMLCanvasElement): WaterRenderer | null => {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true });
  if (!gl) return null;
  const quad = screenQuad(gl), water = openWaterGl(gl, quad);
  if (!water) return null;
  const landEnd = createLandEnd(gl, quad);
  let whole: Layer | null = null;
  const drawn = createTexture(gl), mask = createTexture(gl, gl.NEAREST);
  return {
    prepareExit: (ground) => { if (!gl.isContextLost()) fieldsOf(water, [], [ground]); },
    setEffects: (effects) => { water.effects = effects; },
    resize: (width, height) => {
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
    },
    render: (picture, scene) => {
      if (gl.isContextLost()) return;
      uploadPicture(gl, drawn, picture);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.bindTexture(gl.TEXTURE_2D, mask);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8UI, scene.mask.width, scene.mask.height, 0, gl.RG_INTEGER, gl.UNSIGNED_BYTE, scene.mask.data);
      const screen = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
      const surface = { scene, pass: water.surface, picture: drawn, mask, isScreen: true, strength: 1 };
      if (!landEnd || !scene.goesOn || !isPastShown({ drawnBox: scene.drawnBox, size: scene.mask, shores: scene.shores })) { drawSurface(water, { ...surface, target: screen }); return; }
      whole = fitLayer(gl, whole, screen.width, screen.height);
      drawSurface(water, { ...surface, target: whole });
      landEnd.draw({ picture: whole.texture, mask, size: scene.mask, world: [scene.left, scene.top], drawnBox: scene.drawnBox, shores: scene.shores, target: screen });
    },
    dispose: () => {
      closeWaterGl(water);
      landEnd?.dispose();
      if (whole?.framebuffer) destroyFBO(gl, { framebuffer: whole.framebuffer, texture: whole.texture });
      for (const texture of [drawn, mask]) gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
    },
  };
};

export { createWaterRenderer };
