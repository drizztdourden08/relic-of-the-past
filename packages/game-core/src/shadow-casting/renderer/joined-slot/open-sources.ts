/* @layer bridge-wasm @kind logic */
import { createLayer } from '../../gl-passes/create-layer';
import { heightLayer } from './height-layer';
import type { JoinedSources } from './joined-slot.type';

const openSources = (gl: WebGL2RenderingContext, width: number, height: number): JoinedSources => ({
  surface: heightLayer(gl, width, height), plan: heightLayer(gl, width, height), marksAndLand: createLayer(gl, width, height * 2), tint: createLayer(gl, width, height),
});

export { openSources };
