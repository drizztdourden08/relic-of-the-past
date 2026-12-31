/* @layer bridge-wasm @kind logic */
import type { LightScene, ScenePiece } from '../height-scene';
import { joinedLamps } from './joined-lamps';
import type { LandPiece, Rect } from './joined-land.type';
import { rectOfPiece } from './rect-of-piece';
import { rectShared } from './rect-shared';

const joinedScene = (window: Rect, all: readonly LandPiece[]): LightScene => {
  const { left, top } = window, size = { width: window.right - left, height: window.bottom - top };
  const pieces = all.filter((piece) => rectShared(rectOfPiece(piece), window)).map(({ home, scene }): ScenePiece => ({ left: home[0] - left, top: home[1] - top, scene }));
  return {
    ...size, surface: new Float32Array(0), plan: new Float32Array(0), marks: new Uint8Array(0), pieces, lamps: joinedLamps(pieces, size),
    tint: pieces.some(({ scene }) => scene.tint) ? new Uint8Array(0) : null, land: new Uint8ClampedArray(0), glass: null, added: null, panes: null, windows: [], lift: 1,
    highest: Math.max(0, ...pieces.map(({ scene }) => scene.highest)),
  };
};

export { joinedScene };
