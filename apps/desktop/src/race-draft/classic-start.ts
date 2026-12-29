/* @layer renderer-lib @kind logic */
import { CLASSIC_RULES } from '@rotp/features';
import type { RaceStartValue } from './race-draft.type';

const classicStart = (): RaceStartValue => {
  const { settings, ownGroups, widgets, allow } = CLASSIC_RULES;
  return {
    rules: { settings, ownGroups, widgets, allow, hudLayout: null, namePacks: [], spritePacks: [] },
    play: { language: '', msuPack: '', palace: false },
  };
};

export { classicStart };
