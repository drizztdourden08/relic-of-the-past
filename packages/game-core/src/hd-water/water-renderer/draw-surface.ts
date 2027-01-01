/* @layer bridge-wasm @kind logic */
import { numberTexture } from '../water-field';
import { drawJoinedSurface } from './draw-joined-surface';
import { joinedPlace } from './joined-place';
import { entriesTexture } from './entries-texture';
import { fieldsOf } from './fields-of';
import { paletteTexture } from './palette-texture';
import { ripplesOf } from './ripples-of';
import { surfaceInputs } from './surface-inputs';
import type { SurfaceDraw, WaterGl } from './water-renderer.type';

const drawSurface = (water: WaterGl, draw: SurfaceDraw, relief?: Pick<SurfaceDraw, 'pass' | 'target' | 'glow'>): void => {
  const { scene: asked, isScreen } = draw, { width, height } = asked.mask, { palette, entries } = asked.colors;
  const scene = { ...asked, places: asked.places.map((place) => (place.ground.parts ? joinedPlace(water, place, asked) : place)) };
  const fields = fieldsOf(water, scene.places.map(({ ground }) => ground), scene.ahead);
  entriesTexture(water.gl, { data: entries, width, height }, water.entries);
  if (isScreen || scene.places.some(({ ground }) => !ground.parts)) paletteTexture(water.gl, palette, water.palette);
  numberTexture(water.gl, scene.life.stamps, water.stamps);
  const ripples = water.effects === 'all' ? ripplesOf(water, scene, fields[0]) : null;
  const render = (surface: SurfaceDraw): void => {
    const { pass, target } = surface;
    for (const [at, place] of scene.places.entries()) {
      const field = fields[at];
      if (field && place.ground.parts) drawJoinedSurface(water, surface, place, { field, ripples });
      else if (field) pass.run({ target, isFlipped: target.framebuffer === null, box: [0, 0, width, height], ...surfaceInputs(water, surface, { place, field, ripples, isFirst: isScreen && at === 0 }) });
    }
  };
  render({ ...draw, scene });
  if (relief) render({ ...draw, ...relief, scene });
};

export { drawSurface };
