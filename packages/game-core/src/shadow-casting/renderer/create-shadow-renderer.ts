/* @layer bridge-wasm @kind logic */
import { createFirePass } from '../../real-fire';
import { createBladePass } from '../../sword-glow';
import { createTexture } from '../../webgl/gl-helpers';
import { openDoors } from '../doors';
import { openCanvas } from '../gl-passes';
import { createDust } from './create-dust';
import { createPasses } from './create-passes';
import { createSlot } from './create-slot';
import { disposeRenderer } from './dispose-renderer';
import { drawCover } from './draw-cover';
import { drawOutside } from './draw-outside';
import { drawRoom } from './draw-room';
import { NO_LAYERS, SLOT_COUNT } from './renderer.constants';
import { changeJoined, createJoinedSlot, prepareJoined, setJoined } from './joined-slot';
import { prepareScene } from './prepare-scene';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShadowRenderer } from './renderer.type';
import { restIdleSlot } from './rest-idle-slot';
import { setScenes } from './set-scenes';
import { shownPlaces } from './shown-places';
import { uploadPart } from './upload-part';
import { uploadFrame } from './upload-frame';

const landAndRooms = (gl: WebGL2RenderingContext): Pick<Renderer, 'joined' | 'joinedLand' | 'joinedRooms'> => {
  const joinedLand = createJoinedSlot(gl, false);
  return { joined: joinedLand, joinedLand, joinedRooms: createJoinedSlot(gl, true) };
};

const createShadowRenderer = (canvas: HTMLCanvasElement): ShadowRenderer | null => {
  const opened = openCanvas(canvas);
  if (!opened) return null;
  const { gl, quad } = opened;
  const doors = openDoors(gl, quad);
  const passes = createPasses(gl, quad, doors.air.length > 0), dust = createDust(gl);
  if (!passes || !dust) return null;
  const renderer: Renderer = {
    gl, quad, dust, passes, doors, fire: createFirePass(gl), blade: createBladePass(gl, quad), quality: 'high',
    slots: Array.from({ length: SLOT_COUNT }, () => createSlot(gl)), ahead: null, meetsFrom: null, ...landAndRooms(gl), isJoined: false,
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
    quality: () => renderer.quality,
    setScenes: (scenes) => setScenes(renderer, scenes),
    setJoined: (land) => {
      renderer.isJoined = land !== null;
      if (land) renderer.joined = land.isInside ? renderer.joinedRooms : renderer.joinedLand;
      if (land) setJoined(gl, renderer.joined, land);
      else renderer.joined.shownFrom = null;
    },
    prepareOutdoor: (land) => setJoined(gl, renderer.joinedLand, land),
    prepareJoined: ({ window, isInside }) => prepareJoined(gl, isInside ? renderer.joinedRooms : renderer.joinedLand, window),
    prepareScene: (scene) => prepareScene(renderer, scene),
    changeScene: (before, now, part) => {
      const slot = renderer.slots.find(({ scene }) => scene === before);
      if (slot) uploadPart(gl, Object.assign(slot, { scene: now }), now, part);
      changeJoined(gl, renderer.joinedLand, { before, scene: now }, part);
    },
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
      restIdleSlot(renderer);
    },
    cover: (view, mask) => drawCover(renderer, view, mask),
    clear,
    dispose: () => disposeRenderer(renderer),
  };
};

export { createShadowRenderer };
