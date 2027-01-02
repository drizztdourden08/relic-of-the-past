/* @layer bridge-wasm @kind logic */
import { createLayer, makeFine } from '../../gl-passes';
import type { Layer } from '../../gl-passes';

const heightLayer = (gl: WebGL2RenderingContext, width: number, height: number): Layer => makeFine(gl, createLayer(gl, width, height));

export { heightLayer };
