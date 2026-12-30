/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import { QUAD_STRIP } from '../gl-passes';
import { bakeLamps } from './bake-lamps';
import { bakeSun } from './bake-sun';
import { createDust } from './create-dust';
import { createPasses } from './create-passes';
import { createSlot } from './create-slot';
import { disposeRenderer } from './dispose-renderer';
import { drawCasts } from './draw-casts';
import { drawDust } from './draw-dust';
import { drawPicture } from './draw-picture';
import { drawRoom } from './draw-room';
import { NO_LAYERS, SLOT_COUNT } from './renderer.constants';
import type { LightFrame, Renderer, ShadowRenderer } from './renderer.type';
import { setScenes } from './set-scenes';
import { shownPlaces } from './shown-places';
import { sunLight } from './sun-light';
import { uploadFrame } from './upload-frame';

const createShadowRenderer = (canvas: HTMLCanvasElement): ShadowRenderer | null => {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: false });
  if (!gl) return null;
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(QUAD_STRIP), gl.STATIC_DRAW);
  const passes = createPasses(gl, quad), dust = createDust(gl);
  if (!passes || !dust) return null;
  const renderer: Renderer = {
    gl, quad, dust, passes, quality: 'high',
    slots: Array.from({ length: SLOT_COUNT }, () => createSlot(gl)),
    picture: createTexture(gl), mask: createTexture(gl, gl.NEAREST),
    layers: { ...NO_LAYERS },
  };
  const clear = (): void => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  };
  return {
    setScenes: (scenes) => setScenes(renderer, scenes),
    setQuality: (quality) => { renderer.quality = quality; },
    resize: (width, height) => {
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
    },
    render: (frame: LightFrame) => {
      const shown = shownPlaces(renderer, frame);
      if (gl.isContextLost() || shown.length === 0) return;
      uploadFrame(renderer, frame);
      if (frame.room) drawRoom(renderer, frame, shown, frame.room);
      if (!frame.mood) return;
      const mood = frame.mood, sun = sunLight(mood);
      for (const { slot } of shown) {
        bakeSun(renderer, slot, sun);
        bakeLamps(renderer, slot);
      }
      drawCasts(renderer, frame, shown, () => ({ flat: sun.flat, share: 1 }));
      drawPicture(renderer, frame, shown, { sun, mood });
      for (const part of shown) drawDust(renderer, frame, { part, mood });
    },
    clear,
    dispose: () => disposeRenderer(renderer),
  };
};

export { createShadowRenderer };
