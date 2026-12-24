/* @layer renderer-app @kind logic */
import { devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import { OPEN_SPOT, STEP_REFUSAL } from './hand-play.constants';
import type { StandProbe } from './hand-play.type';

const standProbe = (core: DevCore, areaOrigin: Point): StandProbe => {
  const seen = new Map<string, string>();
  const verdictAt = (at: Point): string => {
    const key = `${at.x},${at.y}`;
    const known = seen.get(key);
    if (known !== undefined) return known;
    const checked = devTeleport.checkPosition(core, { x: at.x - areaOrigin.x, y: at.y - areaOrigin.y });
    const judged = checked.ok || checked.code !== TELEPORT_CODE.invalidPosition;
    const verdict = judged ? OPEN_SPOT : checked.reason ?? '';
    seen.set(key, verdict);
    return verdict;
  };
  return {
    refusalAt: (at) => (verdictAt(at) === OPEN_SPOT ? null : verdictAt(at)),
    firm: (at) => verdictAt(at) === OPEN_SPOT,
    soft: (at) => [OPEN_SPOT, STEP_REFUSAL].includes(verdictAt(at)),
  };
};

export { standProbe };
