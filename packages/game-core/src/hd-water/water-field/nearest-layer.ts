/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../shadow-casting/gl-passes';
import { createFBO } from '../../webgl/gl-helpers';

const nearestLayer = (gl: WebGL2RenderingContext, width: number, height: number): Layer => ({ ...createFBO(gl, width, height, gl.NEAREST), width, height });

export { nearestLayer };
