/* @layer shared-game @kind constants */
import type { ArenaFloor, BossId, RefusalReason } from './boss-arenas.type';

const REFUSED_BOSSES: Readonly<Record<ArenaFloor, Readonly<Partial<Record<BossId, RefusalReason>>>>> = {
  square: {},
  round: { armos: 'small', lanmolas: 'small', arrghus: 'small', blind: 'small', trinexx: 'small', kholdstare: 'layer' },
  palace: { kholdstare: 'layer', trinexx: 'layer' },
  moving: { arrghus: 'floor', kholdstare: 'layer', trinexx: 'layer' },
};

export { REFUSED_BOSSES };
