/* @layer shared-game @kind constants */
import { FIND } from '../finds';
import type { SettingChoice, SettingShares } from '../setting-pattern';

const POT_CONTENTS: readonly SettingChoice[] = [
  FIND.rupee, FIND.blueRupee, FIND.heart, FIND.magic, FIND.fullMagic, FIND.bomb, FIND.arrows, FIND.fairy, FIND.bee, FIND.nothing,
];

const SECRET_OF_CONTENT: Readonly<Record<string, number>> = {
  'rupee': 1, 'blue-rupee': 7, 'heart': 11, 'magic': 12, 'full-magic': 13, 'bomb': 10, 'arrows': 9, 'fairy': 20, 'bee': 3, 'nothing': 0,
};

const START_SHARES: SettingShares = {
  'rupee': 6, 'blue-rupee': 9, 'heart': 26, 'magic': 10, 'full-magic': 2, 'bomb': 10, 'arrows': 8, 'fairy': 2, 'bee': 2, 'nothing': 25,
};

export { POT_CONTENTS, SECRET_OF_CONTENT, START_SHARES };
