/* @layer bridge-wasm @kind logic */
import { createGrovePasses, isGroveNear } from '../grove';
import type { GrovePasses } from '../grove';
import type { WeatherGl } from './weather-renderer.type';

const grovePassesFor = (drawing: WeatherGl, area: number): GrovePasses | null => {
  const { gl, quad, grove } = drawing;
  if (!grove.isAsked && isGroveNear(area)) drawing.grove = { isAsked: true, passes: createGrovePasses(gl, quad) };
  return drawing.grove.passes;
};

export { grovePassesFor };
