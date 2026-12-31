/* @layer bridge-wasm @kind logic */
import { areaInPicture } from './area-in-picture';
import { overlap } from './overlap';
import { LARGE_AREAS, SCREENS_ACROSS, WORLD_BIT } from './places.constants';
import type { Rect } from './places.type';

const isInside = (screen: number, head: number): boolean => {
  const across = (screen % SCREENS_ACROSS) - (head % SCREENS_ACROSS), down = Math.floor(screen / SCREENS_ACROSS) - Math.floor(head / SCREENS_ACROSS);
  return across >= 0 && across < 2 && down >= 0 && down < 2;
};

const headOf = (screen: number): number => [...LARGE_AREAS].find((head) => isInside(screen, head)) ?? screen;

const isHead = (screen: number): boolean => headOf(screen) === screen;

const areasIn = (rect: Rect, playing: number): readonly number[] => {
  const world = playing & WORLD_BIT;
  return Array.from({ length: WORLD_BIT }, (_, screen) => screen).filter(isHead).map((head) => ({ place: head | world, cut: overlap(areaInPicture(head), rect) }))
    .filter(({ place, cut }) => cut !== null && place !== playing)
    .sort((a, b) => (b.cut?.width ?? 0) * (b.cut?.height ?? 0) - (a.cut?.width ?? 0) * (a.cut?.height ?? 0))
    .map(({ place }) => place);
};

export { areasIn };
