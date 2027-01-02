/* @layer shared-game @kind logic */
import type { GbaValues } from '@rotp/features';
import type { SeedGba } from './gba.type';
import { TECHNIQUE_IN_CORE } from './gba-values-of.constants';

const gbaValuesOf = (gba: SeedGba | undefined): GbaValues => (gba === undefined ? {} : {
  ...(gba.technique === undefined ? {} : { swordTechnique: TECHNIQUE_IN_CORE[gba.technique] }),
  lumberjackRiddles: gba.riddles !== undefined,
  beeShop: gba.beeShop === true,
  hammerBreaksRocks: gba.hammerRocks === true,
  mimicCaveEyegores: gba.mimicEyegores === true,
  icePuzzle: gba.icePuzzle === true,
  closedHiddenRoom: gba.hiddenRoomClosed === true,
  palaceHeroesOnly: gba.palaceHeroes === true,
});

export { gbaValuesOf };
