/* @layer bridge-wasm @kind logic */
import { fluidNow } from '../fluid-now';
import { coverSceneNow } from './cover-scene-now';
import { createLitCoverRenderer } from './create-lit-cover-renderer';
import type { KeptPicture, LitCover } from './lit-cover.type';

const createLitCover = (canvas: HTMLCanvasElement): LitCover | null => {
  const renderer = createLitCoverRenderer(canvas), pen = document.createElement('canvas').getContext('2d', { alpha: false });
  if (!renderer || !pen) return null;
  const now: KeptPicture = { view: null, isTaken: false };
  return {
    keep: (layers) => {
      const { view } = fluidNow, [first] = layers;
      fluidNow.hasLitCover = first !== undefined && view !== null;
      if (!first || view?.frame === now.view?.frame) return;
      if (pen.canvas.width !== first.width) pen.canvas.width = first.width;
      if (pen.canvas.height !== first.height) pen.canvas.height = first.height;
      for (const layer of layers) pen.drawImage(layer, 0, 0, first.width, first.height);
      Object.assign(now, { view, isTaken: false });
    },
    draw: () => {
      const scene = now.view && coverSceneNow(now.view);
      if (!scene) return false;
      if (!now.isTaken) renderer.take(pen.canvas);
      now.isTaken = true;
      return renderer.render(scene);
    },
    dispose: () => {
      fluidNow.hasLitCover = false;
      renderer.dispose();
    },
  };
};

export { createLitCover };
