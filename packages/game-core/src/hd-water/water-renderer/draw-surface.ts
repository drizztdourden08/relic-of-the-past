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

const drawSurface = (water: WaterGl, draw: SurfaceDraw): void => {
  const { scene: asked, pass, target, isScreen } = draw, { width, height } = asked.mask, { palette, entries } = asked.colors;
  const scene = { ...asked, places: asked.places.map((place) => (place.ground.parts ? joinedPlace(water, place, asked) : place)) };
  const fields = fieldsOf(water, scene.places.map(({ ground }) => ground));
  entriesTexture(water.gl, { data: entries, width, height }, water.entries);
  paletteTexture(water.gl, palette, water.palette);
  numberTexture(water.gl, scene.life.stamps, water.stamps);
  const ripples = water.effects === 'all' ? ripplesOf(water, scene, fields[0]) : null;
  for (const [at, place] of scene.places.entries()) {
    const field = fields[at];
    if (field && place.ground.parts) drawJoinedSurface(water, { ...draw, scene }, place, { field, ripples });
    else if (field) pass.run({ target, isFlipped: target.framebuffer === null, box: [0, 0, width, height], ...surfaceInputs(water, draw, { place, field, ripples, isFirst: isScreen && at === 0 }) });
  }
};

export { drawSurface };
