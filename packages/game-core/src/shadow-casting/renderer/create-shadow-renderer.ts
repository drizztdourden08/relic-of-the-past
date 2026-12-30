/* @layer bridge-wasm @kind logic */
import { createTexture } from '../../webgl/gl-helpers';
import { openDoors } from '../doors';
import { QUAD_STRIP } from '../gl-passes';
import { createDust } from './create-dust';
import { createPasses } from './create-passes';
import { createSlot } from './create-slot';
import { disposeRenderer } from './dispose-renderer';
import { drawOutside } from './draw-outside';
import { drawRoom } from './draw-room';
import { NO_LAYERS, SLOT_COUNT } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShadowRenderer } from './renderer.type';
import { setScenes } from './set-scenes';
import { shownPlaces } from './shown-places';
import { uploadFrame } from './upload-frame';

const createShadowRenderer = (canvas: HTMLCanvasElement): ShadowRenderer | null => {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: false });
  if (!gl) return null;
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(QUAD_STRIP), gl.STATIC_DRAW);
  const doors = openDoors(gl, quad);
  const passes = createPasses(gl, quad, doors.air.length > 0), dust = createDust(gl);
  if (!passes || !dust) return null;
  const renderer: Renderer = {
    gl, quad, dust, passes, doors, quality: 'high',
    slots: Array.from({ length: SLOT_COUNT }, () => createSlot(gl)),
    picture: createTexture(gl), mask: createTexture(gl, gl.NEAREST), plain: createTexture(gl),
    layers: { ...NO_LAYERS },
    picks: Array.from({ length: SLOT_COUNT }, () => ({ lights: new Set<string>(), pairs: new Map<string, number>(), lastTime: 0 })),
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
      if (frame.mood) drawOutside(renderer, frame, shown, frame.mood);
    },
    clear,
    dispose: () => disposeRenderer(renderer),
  };
};

export { createShadowRenderer };
