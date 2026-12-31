/* @layer bridge-wasm @kind logic */
import { CHANNEL_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { INK } from '../ground-kinds';
import { SAND_INK } from '../ground-surfaces';
import { CREST_LIFT, LIGHT_WOOD, PALE_SOIL, SAME_BLUE_SHARE } from './ground-renderer.constants';
import type { FiveBitColor } from './ground-renderer.type';

const between = (from: number, to: number, share: number): number => Math.round(from + (to - from) * share);
const mixed = (from: FiveBitColor, to: FiveBitColor, share: number): FiveBitColor =>
  [between(from[0], to[0], share), between(from[1], to[1], share), between(from[2], to[2], share)];
const lifted = ([red, green, blue]: FiveBitColor, by: FiveBitColor): FiveBitColor => [red + by[0], green + by[1], blue + by[2]];
const blueShare = ([red, , blue]: FiveBitColor): number => blue / Math.max(1, red);

const paleSoil = (soil: FiveBitColor, wood: FiveBitColor): FiveBitColor =>
  (Math.abs(blueShare(soil) - blueShare(wood)) < SAME_BLUE_SHARE ? mixed(soil, wood, 0.4) : lifted(soil, PALE_SOIL));

const groundTones = (palette: Uint16Array, grassInk: number = INK.grass, edgeInk: number = INK.edge): FiveBitColor[] => {
  const at = (ink: number): FiveBitColor => {
    const color = palette[ink] ?? 0;
    return [color & CHANNEL_MASK, (color >> 5) & CHANNEL_MASK, (color >> 10) & CHANNEL_MASK];
  };
  const grass = at(grassInk), edge = at(edgeInk), blade = at(INK.blade), light = at(INK.bladeLight), soil = at(INK.soil), dark = at(INK.soilDark);
  const crest = at(SAND_INK.crest);
  const root = palette[INK.leafDark] === palette[INK.blade] ? mixed(blade, [0, 0, 0], 0.12) : mixed(blade, at(INK.leafDark), 0.3);
  return [
    lifted(grass, [1, 1, 0.4]), grass, mixed(grass, edge, 0.3), mixed(grass, edge, 0.62), edge,
    mixed(edge, grass, 0.3), edge, mixed(edge, at(INK.rockLine), 0.25),
    light, mixed(light, blade, 0.5), blade, root, mixed(light, grass, 0.6), mixed(root, [0, 0, 0], 0.14),
    paleSoil(soil, at(LIGHT_WOOD)), soil, mixed(soil, dark, 0.45), dark, mixed(dark, at(INK.rock), 0.55),
    crest, mixed(grass, crest, 0.5), lifted(crest, CREST_LIFT), mixed(grass, edge, 0.22),
  ];
};

export { groundTones };
