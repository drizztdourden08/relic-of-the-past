/* @layer bridge-wasm @kind logic */
import { closeLiving } from './close-living';
import { drawLiving } from './draw-living';
import type { PlainPicture } from '../../shadow-casting/renderer';
import type { JoinedGround } from '../joined-ground';
import type { GroundRenderer, GroundScene } from './ground-renderer.type';
import { openGroundGl } from './open-ground-gl';
import { showJoined } from './show-joined';
import { showGround } from './show-ground';
import { uploadScene } from './upload-scene';

const createGroundRenderer = (canvas: HTMLCanvasElement): GroundRenderer | null => {
  const ground = openGroundGl(canvas);
  if (!ground) return null;
  const { gl, quad, show, keeper, joined, joinedRooms, textures } = ground;
  const fit = (width: number, height: number): void => {
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
  };
  const renderJoined = (picture: HTMLCanvasElement | PlainPicture, scene: GroundScene, land: JoinedGround): boolean => {
    const bake = (land.isRoom ? joinedRooms : joined).follow(land), surface = land.parts[0]?.ground.surface, { width, height } = 'data' in picture ? canvas : picture;
    if (!bake || !surface) return false;
    fit(width, height);
    uploadScene(ground, picture, scene);
    const living = drawLiving(ground, scene, [{ home: [land.window.left, land.window.top], surface, bake }]);
    showJoined(ground, scene, { width, height }, { ...land, bake, living });
    return true;
  };
  return {
    render: (picture, scene) => {
      const { width, height } = 'data' in picture ? canvas : picture;
      if (gl.isContextLost()) return false;
      if (scene.joined) return renderJoined(picture, scene, scene.joined);
      keeper.prepare([...scene.shown, ...scene.ahead]);
      const bakes = scene.shown.flatMap((place) => {
        const own = keeper.shown(place);
        return own ? [{ home: place.home, surface: own.ground.surface, bake: own.bake }] : [];
      });
      if (bakes.length === 0) return false;
      fit(width, height);
      uploadScene(ground, picture, scene);
      showGround(ground, scene, { width, height }, { bakes, living: drawLiving(ground, scene, bakes) });
      return true;
    },
    dispose: () => {
      joined.dispose();
      joinedRooms.dispose();
      keeper.dispose();
      if (ground.living) closeLiving(gl, ground.living);
      show.dispose();
      for (const texture of [textures.picture, textures.mask, textures.entries, textures.palette, textures.tones]) gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
    },
  };
};

export { createGroundRenderer };
