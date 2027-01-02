/* @layer bridge-wasm @kind logic */
import { createLayer } from '../../gl-passes';
import { heightLayer } from './height-layer';
import type { JoinedSources } from './joined-slot.type';

const openSources = (gl: WebGL2RenderingContext, width: number, height: number, isInside: boolean): JoinedSources => {
  const colors = (): JoinedSources['tint'] => createLayer(gl, width, height), unused = (): JoinedSources['tint'] => createLayer(gl, 1, 1);
  return {
    surface: heightLayer(gl, width, height), plan: heightLayer(gl, width, height), marksAndLand: isInside ? unused() : createLayer(gl, width, height * 2), tint: isInside ? unused() : colors(),
    marks: isInside ? colors() : null, glass: isInside ? colors() : null, added: isInside ? colors() : null,
  };
};

export { openSources };
