/* @layer bridge-wasm @kind logic */
import { createProgram, createTexture } from '../webgl/gl-helpers';
import { clipToShown } from './clip-to-shown';
import { createMeshStore } from './create-mesh-store';
import { HUD_MASK, NO_GROUND, RIBBON_LABEL } from './path-ribbon.constants';
import type { RibbonLook, RibbonRenderer } from './path-ribbon.type';
import { RIBBON_UNIFORMS } from './ribbon-gl.constants';
import type { RibbonMasks, RibbonUniforms } from './ribbon-gl.type';
import { RIBBON_PIXEL_FRAG } from './ribbon-pixel-frag';
import { RIBBON_SOFT_FRAG } from './ribbon-soft-frag';
import { RIBBON_VERT } from './ribbon-vert';
import { setRibbonLook } from './set-ribbon-look';
import { uploadMask } from './upload-mask';

const createRibbonRenderer = (canvas: HTMLCanvasElement, look: RibbonLook): RibbonRenderer | null => {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  const program = gl && createProgram(gl, RIBBON_VERT, look === 'pixels' ? RIBBON_PIXEL_FRAG : RIBBON_SOFT_FRAG, RIBBON_LABEL);
  if (!gl || !program) return null;
  const at = Object.fromEntries(RIBBON_UNIFORMS.map((name) => [name, gl.getUniformLocation(program, `u_${name}`)])) as RibbonUniforms;
  const setLook = setRibbonLook(gl, at, look);
  const meshes = createMeshStore(gl, program);
  const cover = createTexture(gl, gl.NEAREST);
  const hud = createTexture(gl, gl.NEAREST);
  const layers = createTexture(gl, gl.NEAREST);
  uploadMask(gl, { unit: 0, texture: cover, width: 1, height: 1, bytes: new Uint8Array(1) });
  uploadMask(gl, { unit: 1, texture: hud, width: 1, height: 1, bytes: new Uint8Array(1) });
  uploadMask(gl, { unit: 2, texture: layers, width: 1, height: 1, bytes: new Uint8Array(1) });
  const brighter = gl.getExtension('EXT_blend_minmax');
  const masks: RibbonMasks = { ground: NO_GROUND, hasLayers: false };

  return {
    setCover: (next) => {
      masks.ground = next ? { side: next.side, ...next.origin } : NO_GROUND;
      if (next) uploadMask(gl, { unit: 0, texture: cover, width: next.side, height: next.side, bytes: next.bytes });
    },
    setHud: (bytes) => uploadMask(gl, { unit: 1, texture: hud, ...HUD_MASK, bytes }),
    setLayers: (next) => {
      masks.hasLayers = next !== null;
      if (next) uploadMask(gl, { unit: 2, texture: layers, width: next.width, height: next.height, bytes: next.data, isPaired: true });
    },
    draw: (frame) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.disable(gl.SCISSOR_TEST);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      meshes.keepOnly(frame.ways.map(({ mesh }) => mesh));
      if (frame.ways.length === 0) return;
      clipToShown(gl, frame);
      gl.useProgram(program);
      gl.enable(gl.BLEND);
      gl.blendEquation(brighter ? brighter.MAX_EXT : gl.FUNC_ADD);
      gl.blendFunc(gl.ONE, gl.ONE);
      setLook(frame, masks);
      for (const { mesh, from, grown, fade } of frame.ways) {
        meshes.bind(mesh);
        gl.uniform1f(at.from, from);
        gl.uniform1f(at.total, mesh.total);
        gl.uniform1f(at.grow, grown);
        gl.uniform1f(at.fade, fade);
        gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
      }
    },
    dispose: () => {
      meshes.keepOnly([]);
      gl.deleteTexture(cover);
      gl.deleteTexture(hud);
      gl.deleteTexture(layers);
      gl.deleteProgram(program);
    },
  };
};

export { createRibbonRenderer };
