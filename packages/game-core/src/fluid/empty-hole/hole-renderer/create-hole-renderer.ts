/* @layer bridge-wasm @kind logic */
import { paletteTexture } from '../../../hd-water/water-renderer/palette-texture';
import { uploadPicture } from '../../../hd-water/water-renderer/upload-picture';
import { uploadMask } from '../../../shadow-casting/gl-passes';
import { FULL } from './create-hole-renderer.constants';
import type { HoleGl, HoleRenderer, HoleScene, ShownHoles } from './hole-renderer.type';
import { openHoleGl } from './open-hole-gl';
import { uploadFloorBelow } from './upload-floor-below';
import { uploadHoleRoom } from './upload-hole-room';

const drawHoles = ({ pass, textures }: HoleGl, scene: HoleScene, { width, height }: HTMLCanvasElement): void => {
  const { mask, corner, drawnBox, quarters, camera, mood, bright, shown, step, below } = scene, share = (part: number): number => part / FULL;
  pass.run({
    target: { framebuffer: null, width, height }, box: [0, 0, mask.width, mask.height], isFlipped: true,
    textures: { u_picture: textures.picture, u_mask: textures.mask, u_far: textures.far, u_wall: textures.wall, u_palette: textures.palette, u_below: textures.below },
    vectors: {
      u_drawn: drawnBox, u_quarters: quarters, u_corner: corner, u_camera: camera, u_below_at: below ? [below.x, below.y] : [0, 0], u_glint: mood.glint.map(share),
      'u_mist[0]': mood.mist[0].map(share), 'u_mist[1]': mood.mist[1].map(share), 'u_mist[2]': mood.mist[2].map(share),
    },
    floats: { u_step: step, u_bright: bright, u_shown: shown, u_hasBelow: below ? 1 : 0 }, ints: { u_life: mood.life },
  });
};

const createHoleRenderer = (canvas: HTMLCanvasElement): HoleRenderer | null => {
  const holes = openHoleGl(canvas), shown: ShownHoles = { room: null, below: -1 };
  if (!holes) return null;
  const { gl, quad, pass, textures } = holes;
  return {
    render: (picture, scene) => {
      if (gl.isContextLost()) return false;
      const { width, height } = 'data' in picture ? canvas : picture;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      if (shown.room !== scene.room) uploadHoleRoom(holes, scene.room);
      if (scene.below && shown.below !== scene.below.serial) uploadFloorBelow(holes, scene.below);
      shown.room = scene.room;
      shown.below = scene.below?.serial ?? shown.below;
      uploadPicture(gl, textures.picture, picture);
      uploadMask(gl, textures.mask, scene.mask);
      paletteTexture(gl, scene.palette, textures.palette);
      drawHoles(holes, scene, canvas);
      return true;
    },
    dispose: () => {
      pass.dispose();
      for (const texture of Object.values(textures)) gl.deleteTexture(texture);
      gl.deleteBuffer(quad);
    },
  };
};

export { createHoleRenderer };
