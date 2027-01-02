/* @layer bridge-wasm @kind logic */
import { closeLiving } from './close-living';
import { drawLiving } from './draw-living';
import { drawBlades } from './draw-blades';
import { createArrivals } from './create-arrivals';
import { drawJoinedSpikes } from './draw-joined-spikes';
import { drawSpikes } from './draw-spikes';
import { drawVeils } from './draw-veils';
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
  const { gl, quad, show, keeper, joined, joinedRooms, textures, blades } = ground, arrivals = createArrivals();
  const fit = (width: number, height: number): void => {
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
  };
  const renderJoined = (picture: HTMLCanvasElement | PlainPicture, scene: GroundScene, land: JoinedGround): boolean => {
    if (land.isRoom && scene.exit) joined.follow(scene.exit);
    else if (land.isRoom) joined.rest(true);
    else joinedRooms.rest(false);
    const now = (land.isRoom ? joinedRooms : joined).follow(land), surface = land.parts[0]?.ground.surface, { width, height } = 'data' in picture ? canvas : picture;
    if (!now || !surface || scene.isPreparing) return false;
    const { bake, window } = now;
    fit(width, height);
    uploadScene(ground, picture, scene);
    const living = drawLiving(ground, scene, [{ key: -1, home: [window.left, window.top], surface, bake, share: 1 }]);
    showJoined(ground, scene, { width, height }, { ...land, window, bake, living });
    drawJoinedSpikes(ground, scene, { width, height }, { ...land, window, bake });
    drawBlades(ground, scene, { width, height });
    return true;
  };
  return {
    prepare: (places) => { if (places.length > 0 && !gl.isContextLost()) keeper.prepare(places, true); },
    render: (picture, scene) => {
      const { width, height } = 'data' in picture ? canvas : picture;
      if (gl.isContextLost()) return false;
      if (scene.joined) return renderJoined(picture, scene, scene.joined);
      keeper.prepare([...scene.shown, ...scene.ahead], scene.isUnseen);
      arrivals.keep(scene.shown.map(({ key }) => key));
      const bakes = scene.shown.flatMap((place) => {
        const own = keeper.shown(place), share = arrivals.share(place.key, { isReady: own !== null, isSeen: scene.colors.brightness > 0, time: scene.time });
        return own ? [{ key: place.key, home: place.home, surface: own.ground.surface, bake: own.bake, share }] : [];
      });
      if (bakes.length === 0) return false;
      fit(width, height);
      uploadScene(ground, picture, scene);
      showGround(ground, scene, { width, height }, { bakes, living: drawLiving(ground, scene, bakes) });
      drawSpikes(ground, scene, { width, height }, bakes);
      drawBlades(ground, scene, { width, height });
      drawVeils(ground, scene, { width, height }, bakes);
      return true;
    },
    dispose: () => {
      joined.dispose();
      joinedRooms.dispose();
      keeper.dispose();
      if (ground.living) closeLiving(gl, ground.living);
      show.dispose();
      for (const pass of [ground.spikes, ground.veil, blades.brass, blades.hedgehog, blades.sparks, blades.still]) pass.dispose();
      for (const texture of [textures.picture, textures.mask, textures.entries, textures.palette, textures.tones, blades.hub]) gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
    },
  };
};

export { createGroundRenderer };
