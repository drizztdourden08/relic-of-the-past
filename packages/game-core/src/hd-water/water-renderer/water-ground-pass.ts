/* @layer bridge-wasm @kind logic */
import type { GroundPass } from '../../shadow-casting/doors/doors.type';
import { waterFeed } from '../live-water';
import { closeWaterGl } from './close-water-gl';
import { drawSurface } from './draw-surface';
import { openWaterGl } from './open-water-gl';

const waterGroundPass = (gl: WebGL2RenderingContext, quad: WebGLBuffer): GroundPass | null => {
  const water = openWaterGl(gl, quad);
  if (!water) return null;
  return {
    isNeeded: () => waterFeed.scene !== null,
    draw: ({ picture, mask, quality }, { paint, relief }) => {
      const { scene } = waterFeed;
      if (!scene) return;
      water.effects = quality === 'high' ? 'all' : 'mirrors';
      const shared = { scene, picture, mask, isScreen: false, strength: 1 };
      drawSurface(water, { ...shared, pass: water.surface, target: paint });
      drawSurface(water, { ...shared, pass: water.relief, target: relief });
    },
    dispose: () => closeWaterGl(water),
  };
};

export { waterGroundPass };
