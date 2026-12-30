/* @layer bridge-wasm @kind logic */
import { numberTexture } from '../water-field';
import type { WaterFrame, WaterGl } from './water-renderer.type';

const uploadFrame = ({ gl, picture, mask, entries }: WaterGl, frame: WaterFrame): void => {
  const { data, width, height } = frame.mask;
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, picture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, frame.picture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.bindTexture(gl.TEXTURE_2D, mask);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8UI, width, height, 0, gl.RG_INTEGER, gl.UNSIGNED_BYTE, data);
  numberTexture(gl, { data: frame.entries, width, height }, entries);
};

const drawSurface = (water: WaterGl, frame: WaterFrame): void => {
  const { gl, surface, picture, mask, entries } = water;
  const { width, height } = frame.mask, { field, home } = frame.place;
  uploadFrame(water, frame);
  const target = { framebuffer: null, width: gl.drawingBufferWidth, height: gl.drawingBufferHeight };
  surface.run({
    target, isFlipped: true, box: [0, 0, width, height],
    textures: { u_picture: picture, u_mask: mask, u_entries: entries, u_kinds: field.kinds, u_field: field.layer.texture, u_open: field.open },
    floats: { u_time: frame.time / 1000, u_zoom: target.width / width, u_bright: frame.brightness, u_strength: frame.strength },
    vectors: { u_view: [frame.left, frame.top], u_home: home, u_frame: [width, height], u_size: [field.width, field.height] },
    lists: { u_tones: frame.tones },
  });
};

export { drawSurface };
