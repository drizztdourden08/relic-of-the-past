/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import { QUAD_STRIP } from '../gl-passes';
import { bakeLamps } from './bake-lamps';
import { bakeSun } from './bake-sun';
import { createDust } from './create-dust';
import { createPasses } from './create-passes';
import { disposeRenderer } from './dispose-renderer';
import { drawCasts } from './draw-casts';
import { drawDust } from './draw-dust';
import { drawPicture } from './draw-picture';
import { EMPTY_LAYERS } from './renderer.constants';
import type { LightFrame, Renderer, ShadowRenderer } from './renderer.type';
import { sunLight } from './sun-light';
import { uploadFrame } from './upload-frame';
import { uploadScene } from './upload-scene';

const createShadowRenderer = (canvas: HTMLCanvasElement): ShadowRenderer | null => {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: false });
  if (!gl) return null;
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(QUAD_STRIP), gl.STATIC_DRAW);
  const passes = createPasses(gl, quad), dust = createDust(gl);
  if (!passes || !dust) return null;
  const nearest = (): WebGLTexture => createTexture(gl, gl.NEAREST);
  const renderer: Renderer = {
    gl, quad, dust, passes, scene: null, quality: 'high',
    textures: { surface: nearest(), plan: createTexture(gl), marks: nearest() },
    picture: createTexture(gl), mask: nearest(),
    layers: { ...EMPTY_LAYERS }, baked: { sun: '', lamps: false },
  };
  const clear = (): void => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  };
  return {
    setScene: (scene) => {
      renderer.scene = scene;
      uploadScene(renderer);
    },
    setQuality: (quality) => { renderer.quality = quality; },
    resize: (width, height) => {
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
    },
    render: (frame: LightFrame) => {
      if (gl.isContextLost() || !renderer.scene) return;
      const sun = sunLight(frame.mood);
      uploadFrame(renderer, frame);
      bakeSun(renderer, sun);
      bakeLamps(renderer);
      drawCasts(renderer, frame, sun);
      drawPicture(renderer, frame, sun);
      drawDust(renderer, frame);
    },
    clear,
    dispose: () => disposeRenderer(renderer),
  };
};

export { createShadowRenderer };
