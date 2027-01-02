/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { cutValues } from '../../shadow-casting/scene-patch';
import type { Cuttable } from './cropper.type';
import { RIM_TILES } from './rimmed-land.constants';

const cropper = (width: number, across: number): (<T extends Cuttable>(from: T, channels: number) => T) => {
  const rim = RIM_TILES * TILE_PX;
  return (from, channels) => cutValues(from, width * channels, { left: rim * channels, right: (rim + across) * channels, top: rim, bottom: rim + across });
};

export { cropper };
