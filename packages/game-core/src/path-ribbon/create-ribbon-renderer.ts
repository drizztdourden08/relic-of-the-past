/* @layer bridge-wasm @kind logic */
import { createProgram, createTexture } from '../webgl/gl-helpers';
import { AHEAD_PX, LOOK_STRENGTH, RIBBON_LABEL, VERTEX_FLOATS } from './path-ribbon.constants';
import type { RibbonFrame, RibbonLook, RibbonMesh, RibbonRenderer } from './path-ribbon.type';
import { RIBBON_PIXEL_FRAG } from './ribbon-pixel-frag';
import { RIBBON_SOFT_FRAG } from './ribbon-soft-frag';
import { RIBBON_VERT } from './ribbon-vert';

const FLOAT_BYTES = 4;
const ATTRIBUTES = [['a_at', 2, 0], ['a_uv', 2, 2], ['a_side', 3, 4]] as const;

interface MeshBuffers {
  vertices: WebGLBuffer | null;
  indices: WebGLBuffer | null;
}

const uploadMesh = (gl: WebGLRenderingContext, mesh: RibbonMesh): MeshBuffers => {
  const buffers = { vertices: gl.createBuffer(), indices: gl.createBuffer() };
  gl.bindBuffer(gl.ARRAY_BUFFER, buffers.vertices);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffers.indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
  return buffers;
};

const createRibbonRenderer = (canvas: HTMLCanvasElement, look: RibbonLook): RibbonRenderer | null => {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  const program = gl && createProgram(gl, RIBBON_VERT, look === 'pixels' ? RIBBON_PIXEL_FRAG : RIBBON_SOFT_FRAG, RIBBON_LABEL);
  if (!gl || !program) return null;
  const at = (name: string): WebGLUniformLocation | null => gl.getUniformLocation(program, name);
  const [view, coverAt, coverSide, deep, pale] = [at('u_view'), at('u_coverAt'), at('u_coverSide'), at('u_deep'), at('u_pale')];
  const [time, from, ahead, total, grow, fade] = [at('u_time'), at('u_from'), at('u_ahead'), at('u_total'), at('u_grow'), at('u_fade')];
  const [strength, light, move] = [at('u_strength'), at('u_light'), at('u_move')];
  const cover = createTexture(gl, gl.NEAREST);
  const brighter = gl.getExtension('EXT_blend_minmax');
  const known = new Map<RibbonMesh, MeshBuffers>();
  let placed: { side: number; x: number; y: number } = { side: 0, x: 0, y: 0 };

  const forget = (keep: readonly RibbonMesh[]): void => {
    for (const [mesh, { vertices, indices }] of known) {
      if (keep.includes(mesh)) continue;
      gl.deleteBuffer(vertices);
      gl.deleteBuffer(indices);
      known.delete(mesh);
    }
  };

  const bind = (mesh: RibbonMesh): void => {
    const buffers = known.get(mesh) ?? uploadMesh(gl, mesh);
    known.set(mesh, buffers);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers.vertices);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffers.indices);
    for (const [name, size, offset] of ATTRIBUTES) {
      const slot = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot, size, gl.FLOAT, false, VERTEX_FLOATS * FLOAT_BYTES, offset * FLOAT_BYTES);
    }
  };

  const setLook = (frame: RibbonFrame): void => {
    gl.uniform4f(view, frame.view.left, frame.view.top, frame.view.width, frame.view.height);
    gl.uniform2f(coverAt, placed.x, placed.y);
    gl.uniform1f(coverSide, placed.side);
    gl.uniform3f(deep, ...frame.colours[0]);
    gl.uniform3f(pale, ...frame.colours[1]);
    gl.uniform1f(time, frame.seconds);
    gl.uniform1f(ahead, AHEAD_PX[look]);
    gl.uniform1f(strength, frame.strength * LOOK_STRENGTH[look]);
    gl.uniform1f(light, frame.light);
    gl.uniform1f(move, frame.moves ? 1 : 0);
  };

  return {
    setCover: (next) => {
      placed = next ? { side: next.side, ...next.origin } : { side: 0, x: 0, y: 0 };
      if (!next) return;
      gl.bindTexture(gl.TEXTURE_2D, cover);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, next.side, next.side, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, next.bytes);
    },
    draw: (frame) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      forget(frame.ways.map(({ mesh }) => mesh));
      if (frame.ways.length === 0) return;
      gl.useProgram(program);
      gl.enable(gl.BLEND);
      gl.blendEquation(brighter ? brighter.MAX_EXT : gl.FUNC_ADD);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.bindTexture(gl.TEXTURE_2D, cover);
      setLook(frame);
      for (const way of frame.ways) {
        bind(way.mesh);
        gl.uniform1f(from, way.from);
        gl.uniform1f(total, way.mesh.total);
        gl.uniform1f(grow, way.grown);
        gl.uniform1f(fade, way.fade);
        gl.drawElements(gl.TRIANGLES, way.mesh.indices.length, gl.UNSIGNED_SHORT, 0);
      }
    },
    dispose: () => {
      forget([]);
      gl.deleteTexture(cover);
      gl.deleteProgram(program);
    },
  };
};

export { createRibbonRenderer };
