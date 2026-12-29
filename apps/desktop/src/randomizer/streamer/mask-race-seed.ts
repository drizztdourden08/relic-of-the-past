/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { activeRace } from '@app/game/race/active-race';
import { textOf } from '@app/shell/text-bridge';
import { SPHERE_COUNT } from './log-secrets.constants';

const maskRaceSeed = (line: string): string => {
  const seed = activeRace()?.hiddenSeed ?? null;
  if (seed === null) return line;
  return line.replaceAll(seed, textOf(msg('views-game-layer:streamer.hidden'))).replace(SPHERE_COUNT, '');
};

export { maskRaceSeed };
