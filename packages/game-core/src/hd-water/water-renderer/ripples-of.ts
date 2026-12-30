/* @layer bridge-wasm @kind logic */
import type { WaterScene } from '../live-water';
import type { WaterField } from '../water-field';
import type { WaterGl } from './water-renderer.type';

const ripplesOf = ({ ripples }: WaterGl, { places, left, top, time, life }: WaterScene, field: WaterField | undefined): WebGLTexture | null => {
  const home = places[0]?.home;
  return ripples && field && home ? ripples.step({ left, top, time, home, field, pushes: life.pushes }) : null;
};

export { ripplesOf };
