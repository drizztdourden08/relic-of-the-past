/* @layer shared-game @kind logic */
import type { PackNames } from '../names/resolve/name-layers.type';
import type { LanguageSet } from '../types';
import { bakedMenuNames } from './baked-menu-names';
import { nameBakeOf } from './name-bake';

const screensWithNames = (set: LanguageSet, namePacks: PackNames[]): LanguageSet['screens'] => {
  if (namePacks.length === 0) return set.screens;
  const bake = nameBakeOf(set, namePacks);
  return bake === null ? set.screens : bakedMenuNames(set.screens, bake).screens;
};

export { screensWithNames };
