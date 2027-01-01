/* @layer bridge-wasm @kind logic */
import type { GroundPass } from '../../shadow-casting/doors/doors.type';
import { waterFeed } from '../live-water';
import { closeWaterGl } from './close-water-gl';
import { drawSurface } from './draw-surface';
import { fieldsOf } from './fields-of';
import { glowOf } from './glow-of';
import { openWaterGl } from './open-water-gl';

const waterGroundPass = (gl: WebGL2RenderingContext, quad: WebGLBuffer): GroundPass | null => {
  const water = openWaterGl(gl, quad);
  if (!water) return null;
  return {
    prepareExit: () => { if (waterFeed.exit) fieldsOf(water, [], [waterFeed.exit]); },
    isNeeded: () => waterFeed.scene !== null,
    draw: (inputs, { paint, relief }) => {
      const { picture, mask, quality } = inputs, { scene } = waterFeed;
      if (!scene) return;
      water.effects = quality === 'high' ? 'all' : 'mirrors';
      const shared = { scene, picture, mask, isScreen: false, strength: 1 };
      drawSurface(water, { ...shared, pass: water.surface, target: paint }, { pass: water.relief, target: relief, glow: glowOf(inputs) });
    },
    dispose: () => closeWaterGl(water),
  };
};

export { waterGroundPass };
