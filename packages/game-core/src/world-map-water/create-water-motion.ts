/* @layer bridge-wasm @kind logic */
import { makeWaterField } from './field/make-water-field';
import { fallLevel } from './fall-level';
import { lakeLevel } from './lake-level';
import { lightPixels } from './light-pixels';
import { riverLevel } from './river-level';
import { toneReach } from './tone-reach';
import { waterTones } from './water-tones';
import { FULL_STEP, LOOP_TICKS, WATER_KIND } from './world-map-water.constants';
import type { WaterField, WaterMotion, WaterPicture } from './world-map-water.type';

const shadeAt = (field: WaterField, at: number, tick: number): number => {
  const kind = field.kind[at];
  if (kind === WATER_KIND.fall) return fallLevel(field, at, tick);
  if (kind === WATER_KIND.lake) return lakeLevel(at % field.size, Math.floor(at / field.size), tick);
  return riverLevel(field.course[at] ?? 0, field.lane[at] ?? 0, tick);
};

const createWaterMotion = (picture: WaterPicture): WaterMotion | null => {
  const tones = waterTones(picture);
  if (!tones) return null;
  const reach = toneReach(tones);
  const field = makeWaterField(picture.water, lightPixels(picture, tones), picture.size);
  const moving = [...field.kind.keys()].filter((at) => field.kind[at] !== WATER_KIND.still);
  const levels = new Uint8Array(picture.size * picture.size);
  return {
    size: picture.size,
    tones,
    levelsAt: (tick) => {
      for (const at of moving) levels[at] = 1 + Math.round(Math.min(1, shadeAt(field, at, tick % LOOP_TICKS) * reach) * FULL_STEP);
      return levels;
    },
  };
};

export { createWaterMotion };
