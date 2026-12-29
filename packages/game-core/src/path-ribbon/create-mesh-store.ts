/* @layer bridge-wasm @kind logic */
import { VERTEX_FLOATS } from './path-ribbon.constants';
import type { RibbonMesh } from './path-ribbon.type';
import { FLOAT_BYTES, RIBBON_ATTRIBUTES } from './ribbon-gl.constants';
import type { MeshBuffers, MeshStore } from './ribbon-gl.type';

const uploadMesh = (gl: WebGLRenderingContext, mesh: RibbonMesh): MeshBuffers => {
  const buffers = { vertices: gl.createBuffer(), indices: gl.createBuffer() };
  gl.bindBuffer(gl.ARRAY_BUFFER, buffers.vertices);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffers.indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
  return buffers;
};

const createMeshStore = (gl: WebGLRenderingContext, program: WebGLProgram): MeshStore => {
  const known = new Map<RibbonMesh, MeshBuffers>();
  return {
    bind: (mesh) => {
      const buffers = known.get(mesh) ?? uploadMesh(gl, mesh);
      known.set(mesh, buffers);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers.vertices);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffers.indices);
      for (const [name, size, offset] of RIBBON_ATTRIBUTES) {
        const slot = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(slot);
        gl.vertexAttribPointer(slot, size, gl.FLOAT, false, VERTEX_FLOATS * FLOAT_BYTES, offset * FLOAT_BYTES);
      }
    },
    keepOnly: (meshes) => {
      for (const [mesh, { vertices, indices }] of known) {
        if (meshes.includes(mesh)) continue;
        gl.deleteBuffer(vertices);
        gl.deleteBuffer(indices);
        known.delete(mesh);
      }
    },
  };
};

export { createMeshStore };
