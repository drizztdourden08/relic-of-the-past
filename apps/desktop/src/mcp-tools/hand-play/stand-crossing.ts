/* @layer renderer-app @kind logic */
import { devTeleport, readGameState, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore, DevGameState, TeleportReport } from '@rotp/game-core';
import type { HandExit } from '@rotp/navigation';
import { NO_PLACE_HINT, STAND_SCENE_NOTE, STAND_STILL_LOADING } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { matchesTarget } from './matches-target';
import { screenKey } from './screen-key';
import { screenPlace } from './screen-place';
import type { StandCrossing, StandVerdict } from './stand-crossing.type';
import { targetName } from './target-name';
import { trueTarget } from './true-target';

const stayed = ({ code, advice }: TeleportReport): StandVerdict =>
  (code === TELEPORT_CODE.ok
    ? { ok: true, note: STAND_SCENE_NOTE }
    : { ok: false, error: `the game ran a scene at the stand tile and play has not resumed: ${advice}` });

const arrived = (live: LiveScreen, exit: HandExit, after: DevGameState): StandVerdict => {
  const reached = after.screenId ?? 'an unknown screen';
  if (matchesTarget(trueTarget(live, exit), after)) {
    return {
      ok: true,
      note: `the game took Link through this exit on the way to the stand tile: he is on ${reached} now, so `
        + 'rotp_go_through_exit is not needed',
    };
  }
  return {
    ok: false,
    error: `the game changed screen on the way to the stand tile: Link is on ${reached}, not on the `
      + `${targetName(exit)}; ${NO_PLACE_HINT}`,
  };
};

const standCrossing = (core: DevCore, live: LiveScreen, exit: HandExit): StandCrossing => {
  const waited = devTeleport.wait(core);
  const after = readGameState(core);
  const facts = { to: screenPlace(after), end: after.position.world };
  if (waited.code === TELEPORT_CODE.loadTimedOut) {
    return { ok: false, error: STAND_STILL_LOADING, transitionStarted: true, wentThrough: false, ...facts };
  }
  if (screenKey(waited) === live.key) return { ...stayed(waited), transitionStarted: false, wentThrough: false, ...facts };
  const verdict = arrived(live, exit, after);
  return { ...verdict, transitionStarted: true, wentThrough: verdict.ok, ...facts };
};

export { standCrossing };
