/* @layer renderer-hud @kind logic */
import { createPlainWater, createWaterEffect } from '@rotp/game-core';
import type { WorldMapPicture } from '@rotp/game-core';
import { REDUCED_MOTION, WATER_STRENGTH } from '../HudWorldMap.constants';
import type { HudWorldView, WorldWater } from '../HudWorldMap.type';

const createWorldWater = (viewNow: () => HudWorldView): WorldWater => {
  const lessMotion = window.matchMedia(REDUCED_MOTION);
  const isStill = (): boolean => !viewNow().movesWater || viewNow().quality === 'still' || lessMotion.matches;
  const plain = new Map<WorldMapPicture, ((time: number) => ImageData) | null>();
  return {
    effect: createWaterEffect({ strength: WATER_STRENGTH, isStill }),
    plainPicture: (picture, time) => {
      if (!plain.has(picture)) plain.set(picture, createPlainWater(picture));
      const moving = isStill() ? null : plain.get(picture)?.(time);
      return moving ?? new ImageData(picture.colours, picture.size, picture.size);
    },
  };
};

export { createWorldWater };
