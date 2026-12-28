/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import { fittingScreens } from '@rotp/game-core';
import { screenIdForGameId } from '@rotp/game-data';
import type { HandExitTarget } from '../hand-play.type';
import type { ExitPass } from './exits.type';
import { handTarget } from './hand-target';

const entranceTarget = ({ id, target }: ScreenCrossing, { screenIndex }: ExitPass): HandExitTarget => {
  const known = handTarget(target);
  if (known.room === null) return known;
  const outdoors = screenIdForGameId({ kind: 'overworld', screen: screenIndex }) ?? undefined;
  const { screens, fitting, isSure } = fittingScreens({ room: known.room, entrance: Number(id.split(':')[1]), outdoors });
  const [screen] = fitting;
  return screen && (isSure || screens.length === 1) ? { ...known, screenId: screen.id, name: screen.name } : known;
};

export { entranceTarget };
