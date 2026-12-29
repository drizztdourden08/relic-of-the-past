/* @layer bridge-wasm @kind logic */
import { CLOUD_TONES } from './cloud-tones.constants';
import { compileProgram } from './compile-program';
import { fillHidden } from './fill-hidden';
import { hiddenTexture } from './hidden-texture';
import { pictureTexture } from './picture-texture';
import { CLOUD_FRAGMENT } from './shaders/cloud-fragment.constants';
import { MAP_FRAGMENT } from './shaders/map-fragment.constants';
import type { WorldMapEffect, WorldMapFrame, WorldMapPainter, WorldMapPainterOptions } from './world-map-painter.type';

const createWorldMapPainter = (canvas: HTMLCanvasElement, { pictures, quality }: WorldMapPainterOptions): WorldMapPainter | null => {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
  if (!gl) return null;
  const [mapProgram, cloudProgram] = [compileProgram(gl, MAP_FRAGMENT), compileProgram(gl, CLOUD_FRAGMENT)];
  if (!mapProgram || !cloudProgram) return null;
  const textures = { light: pictureTexture(gl, pictures.light), dark: pictureTexture(gl, pictures.dark) };
  const hidden = hiddenTexture(gl);
  const extra: { effect: WorldMapEffect | null } = { effect: null };

  const start = (program: WebGLProgram, { sight }: WorldMapFrame): ((name: string) => WebGLUniformLocation | null) => {
    gl.useProgram(program);
    const at = (name: string): WebGLUniformLocation | null => gl.getUniformLocation(program, name);
    gl.uniform2f(at('uView'), canvas.width, canvas.height);
    gl.uniform2f(at('uMiddle'), sight.x, sight.y);
    gl.uniform1f(at('uTall'), sight.tall);
    return at;
  };

  const paintMap = (frame: WorldMapFrame): void => {
    const at = start(mapProgram, frame);
    gl.uniform1f(at('uSize'), pictures[frame.side].size);
    gl.bindTexture(gl.TEXTURE_2D, textures[frame.side]);
    gl.disable(gl.BLEND);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const paintClouds = (frame: WorldMapFrame): void => {
    const at = start(cloudProgram, frame);
    gl.uniform1f(at('uTime'), quality === 'still' ? 0 : frame.time);
    gl.uniform1f(at('uThin'), quality === 'full' ? 1 : 0);
    gl.uniform3fv(at('uTones'), CLOUD_TONES[frame.side]);
    fillHidden(gl, hidden, frame.hidden);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  return {
    paint: (frame) => {
      if (gl.isContextLost()) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.viewport(0, 0, canvas.width, canvas.height);
      paintMap(frame);
      extra.effect?.({ gl, picture: pictures[frame.side], frame, width: canvas.width, height: canvas.height });
      paintClouds(frame);
    },
    resize: (width, height) => { Object.assign(canvas, { width, height }); },
    setEffect: (effect) => { extra.effect = effect; },
    dispose: () => {
      [textures.light, textures.dark, hidden].forEach((texture) => gl.deleteTexture(texture));
      [mapProgram, cloudProgram].forEach((program) => gl.deleteProgram(program));
    },
  };
};

export { createWorldMapPainter };
