/* @layer bridge-wasm @kind logic */
import type { FirePass, StylePass } from './create-fire-pass.type';
import { createStylePass } from './create-style-pass';

const createFirePass = (gl: WebGL2RenderingContext): FirePass => {
  const styles = new Map<boolean, StylePass | null>();
  const styleOf = (isModern: boolean): StylePass | null => {
    if (!styles.has(isModern)) styles.set(isModern, createStylePass(gl, isModern));
    return styles.get(isModern) ?? null;
  };
  return {
    prepare: (isModern) => { styleOf(isModern); },
    draw: (draw) => styleOf(draw.isModern)?.draw(draw),
    dispose: () => {
      for (const style of styles.values()) style?.dispose();
      styles.clear();
    },
  };
};

export { createFirePass };
