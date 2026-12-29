/* @layer bridge-wasm @kind logic */
import type { PassRun } from './gl-pass.type';

type Place = (name: string) => WebGLUniformLocation | null;

const setVector = (gl: WebGL2RenderingContext, place: WebGLUniformLocation | null, values: readonly number[]): void => {
  if (values.length === 2) gl.uniform2fv(place, values);
  else if (values.length === 3) gl.uniform3fv(place, values);
  else gl.uniform4fv(place, values);
};

const setUniforms = (gl: WebGL2RenderingContext, place: Place, options: PassRun): void => {
  const { floats = {}, vectors = {}, ints = {}, uints = {}, lists = {} } = options;
  for (const [name, value] of Object.entries(floats)) gl.uniform1f(place(name), value);
  for (const [name, value] of Object.entries(ints)) gl.uniform1i(place(name), value);
  for (const [name, value] of Object.entries(uints)) gl.uniform1ui(place(name), value);
  for (const [name, values] of Object.entries(vectors)) setVector(gl, place(name), values);
  for (const [name, values] of Object.entries(lists)) gl.uniform4fv(place(name), values);
};

export { setUniforms };
