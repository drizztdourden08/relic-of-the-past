/* @layer bridge-wasm @kind logic */
import type { PassRun, Place } from './gl-pass.type';

const setVector = (gl: WebGL2RenderingContext, place: WebGLUniformLocation | null, values: readonly number[]): void => {
  if (values.length === 2) gl.uniform2fv(place, values);
  else if (values.length === 3) gl.uniform3fv(place, values);
  else gl.uniform4fv(place, values);
};

const forEach = <T>(values: Record<string, T> | undefined, set: (name: string, value: T) => void): void => {
  for (const [name, value] of Object.entries(values ?? {})) set(name, value);
};

const setUniforms = (gl: WebGL2RenderingContext, place: Place, { floats, vectors, ints, uints, lists }: PassRun): void => {
  forEach(floats, (name, value) => gl.uniform1f(place(name), value));
  forEach(ints, (name, value) => gl.uniform1i(place(name), value));
  forEach(uints, (name, value) => gl.uniform1ui(place(name), value));
  forEach(vectors, (name, values) => setVector(gl, place(name), values));
  forEach(lists, (name, values) => gl.uniform4fv(place(name), values));
};

export { setUniforms };
