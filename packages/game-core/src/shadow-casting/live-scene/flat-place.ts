/* @layer bridge-wasm @kind logic */
import type { LandOrder } from '../../land-builder';
import { TILE_PX } from '../area-tiles';
import { emptyDraft, packScene } from '../height-scene';
import type { LivePlace } from './live-scene.type';

const flatPlace = ({ area, project, tiles }: LandOrder): LivePlace | null => {
  if (project.screens[area]?.isFinished !== true) return null;
  const { cols, rows } = tiles, width = cols * TILE_PX, height = rows * TILE_PX, level = new Float32Array(width * height);
  const packed = packScene(emptyDraft(width, height), { tiles: [], heights: level, plan: level, faces: null, normalX: level, normalY: level }, []);
  const scene = { ...packed, land: new Uint8ClampedArray(width * height * 4).fill(255) };
  return { area, project, scene, words: new Uint16Array(0), pictures: new Uint16Array(0), isFlat: true };
};

export { flatPlace };
