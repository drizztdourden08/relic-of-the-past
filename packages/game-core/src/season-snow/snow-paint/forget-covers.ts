/* @layer bridge-wasm @kind logic */
import type { ShownCover, SnowGl } from './snow-paint.type';

const forgetCovers = ({ gl, lands, fields }: SnowGl, covers: readonly ShownCover[]): void => {
  for (const [land, { hold, look }] of lands) {
    if (covers.some((shown) => shown.land === land)) continue;
    gl.deleteTexture(hold);
    gl.deleteTexture(look);
    lands.delete(land);
  }
  for (const [field, texture] of fields) {
    if (covers.some((shown) => shown.field === field)) continue;
    gl.deleteTexture(texture);
    fields.delete(field);
  }
};

export { forgetCovers };
