/* @layer shared-types @kind types */
import type { EnvironmentSpriteId } from '../environment-sprite-id.type';

interface GameplaySettings {
  autoSkipDialog: boolean;
  prefillFileName: boolean;
  extendedLetters: boolean;
  namesInTrackers: boolean;
  turnWhileDashing: boolean;
  allowDiving: boolean;
  mirrorToDarkworld: boolean;
  collectItemsWithSword: boolean;
  breakPotsWithSword: readonly string[];
  disableLowHealthBeep: boolean;
  skipIntroOnKeypress: boolean;
  disableTelepathy: boolean;
  showMaxItemsInYellow: boolean;
  moreActiveBombs: boolean;
  carryMoreRupees: boolean;
  miscBugFixes: boolean;
  gameChangingBugFixes: boolean;
  cancelBirdTravel: boolean;
  environmentSpriteToggles?: Partial<Record<EnvironmentSpriteId, boolean>>;
  bugFixToggles?: Record<string, boolean>;
  archeryNeedsBow: boolean;
  extraDungeon: boolean;
  quickFloorSwitches: boolean;
  smoothShutters: boolean;
  wallmastersStayDefeated: boolean;
  statuesAnyWay: boolean;
  groveGames: boolean;
  walkSpeed: number;
  itemSwitchLR: boolean;
  itemSwitchLRLimit: boolean;
}

export type { GameplaySettings };
