/* @layer bridge-wasm @kind logic */
import { weatherNow } from '../../hd-weather/weather-now';
import type { WaterScene } from '../live-water';
import type { WaterField } from '../water-field';
import type { WaterGl } from './water-renderer.type';

const ripplesOf = ({ ripples }: WaterGl, { places, left, top, time, life }: WaterScene, field: WaterField | undefined): WebGLTexture | null => {
  const home = places[0]?.home;
  if (!ripples || !field || !home) return null;
  weatherNow.markWaves(time);
  return ripples.step({ left, top, time, home, field, pushes: life.pushes, wakes: life.wakes, ways: life.ways, rain: weatherNow.latest().rain });
};

export { ripplesOf };
