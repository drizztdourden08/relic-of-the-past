/* @layer bridge-wasm @kind logic */
import { createProgram, createTexture } from '../webgl/gl-helpers';
import { createMeshStore } from './create-mesh-store';
import { NO_GROUND, RIBBON_LABEL } from './path-ribbon.constants';
import type { RibbonLook, RibbonRenderer } from './path-ribbon.type';
import { RIBBON_UNIFORMS } from './ribbon-gl.constants';
import type { RibbonGround, RibbonUniforms } from './ribbon-gl.type';
import { RIBBON_PIXEL_FRAG } from './ribbon-pixel-frag';
import { RIBBON_SOFT_FRAG } from './ribbon-soft-frag';
import { RIBBON_VERT } from './ribbon-vert';
import { setRibbonLook } from './set-ribbon-look';

const createRibbonRenderer = (canvas: HTMLCanvasElement, look: RibbonLook): RibbonRenderer | null => {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  const program = gl && createProgram(gl, RIBBON_VERT, look === 'pixels' ? RIBBON_PIXEL_FRAG : RIBBON_SOFT_FRAG, RIBBON_LABEL);
  if (!gl || !program) return null;
  const at = Object.fromEntries(RIBBON_UNIFORMS.map((name) => [name, gl.getUniformLocation(program, `u_${name}`)])) as RibbonUniforms;
  const setLook = setRibbonLook(gl, at, look);
  const meshes = createMeshStore(gl, program);
  const cover = createTexture(gl, gl.NEAREST);
  const brighter = gl.getExtension('EXT_blend_minmax');
  let ground: RibbonGround = NO_GROUND;

  return {
    setCover: (next) => {
      ground = next ? { side: next.side, ...next.origin } : NO_GROUND;
      if (!next) return;
      gl.bindTexture(gl.TEXTURE_2D, cover);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, next.side, next.side, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, next.bytes);
    },
    draw: (frame) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      meshes.keepOnly(frame.ways.map(({ mesh }) => mesh));
      if (frame.ways.length === 0) return;
      gl.useProgram(program);
      gl.enable(gl.BLEND);
      gl.blendEquation(brighter ? brighter.MAX_EXT : gl.FUNC_ADD);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.bindTexture(gl.TEXTURE_2D, cover);
      setLook(frame, ground);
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
      gl.deleteProgram(program);
    },
  };
};

export { createRibbonRenderer };
