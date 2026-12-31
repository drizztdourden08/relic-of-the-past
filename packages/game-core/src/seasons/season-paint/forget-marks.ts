/* @layer bridge-wasm @kind logic */
import type { SeasonLand } from '../season-land';
import type { SeasonGl } from './season-paint.type';

const forgetMarks = ({ gl, marks }: SeasonGl, kept: readonly SeasonLand[]): void => {
  for (const [land, texture] of marks) {
    if (kept.includes(land)) continue;
    gl.deleteTexture(texture);
    marks.delete(land);
  }
};

export { forgetMarks };
