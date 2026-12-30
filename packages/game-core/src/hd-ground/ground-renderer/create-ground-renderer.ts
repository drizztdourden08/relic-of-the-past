/* @layer bridge-wasm @kind logic */
import type { GroundRenderer } from './ground-renderer.type';
import { openGroundGl } from './open-ground-gl';
import { placeTones } from './place-tones';
import { tonesTexture } from './tones-texture';
import { uploadScene } from './upload-scene';

const createGroundRenderer = (canvas: HTMLCanvasElement): GroundRenderer | null => {
  const ground = openGroundGl(canvas);
  if (!ground) return null;
  const { gl, quad, show, keeper, textures } = ground;
  return {
    render: (picture, scene) => {
      const { width, height } = scene.mask;
      if (gl.isContextLost()) return false;
      keeper.prepare([...scene.shown, ...scene.ahead]);
      const places = scene.shown.flatMap((place) => {
        const bake = keeper.shown(place);
        return bake ? [{ place, bake }] : [];
      });
      if (places.length === 0) return false;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      uploadScene(ground, picture, scene);
      for (const [at, { place: { home, ground: own }, bake }] of places.entries()) {
        tonesTexture(gl, placeTones(scene.colors.palette, own.surface), textures.tones);
        show.run({
          target: { framebuffer: null, width, height }, box: [0, 0, width, height], isFlipped: true,
          textures: {
            u_picture: textures.picture, u_mask: textures.mask, u_shown: textures.entries, u_tones: textures.tones, u_palette: textures.palette,
            u_entries: bake.entries, u_baked: bake.layers.baked.texture,
          },
          floats: { u_isFirst: at === 0 ? 1 : 0, u_bright: scene.colors.brightness, u_mixed: scene.colors.veilShare },
          vectors: { u_view: [scene.left - home[0], scene.top - home[1]], u_size: [bake.width, bake.height] },
        });
      }
      return true;
    },
    dispose: () => {
      keeper.dispose();
      show.dispose();
      for (const texture of [textures.picture, textures.mask, textures.entries, textures.palette, textures.tones]) gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
    },
  };
};

export { createGroundRenderer };
