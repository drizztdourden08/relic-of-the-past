/* @layer shared-game @kind constants */
import { AGAHNIM } from '../records/sprite-targets/agahnim';
import { BLACKSMITHS } from '../records/sprite-targets/blacksmiths';
import { FORTUNE_TELLER } from '../records/sprite-targets/fortune-teller';
import { PRIEST } from '../records/sprite-targets/priest';
import { SAHASRAHLA } from '../records/sprite-targets/sahasrahla';
import { SICK_KID } from '../records/sprite-targets/sick-kid';
import { UNCLE } from '../records/sprite-targets/uncle';
import { WITCH } from '../records/sprite-targets/witch';
import type { SpriteTargetRecord } from './types';

const SPRITE_TARGETS: readonly SpriteTargetRecord[] = [
  AGAHNIM, UNCLE, PRIEST, SAHASRAHLA, SICK_KID, FORTUNE_TELLER, WITCH, BLACKSMITHS,
];

export { SPRITE_TARGETS };
