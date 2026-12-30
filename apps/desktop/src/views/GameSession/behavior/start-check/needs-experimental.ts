/* @layer renderer-appshell @kind logic */
import type { GameSettings } from '@rotp/features';
import { mayPlayOnline } from '@app/game/race/may-play-online';

const needsExperimental = ({ randomizer, race }: Pick<Profile, 'randomizer' | 'race'>, settings: GameSettings): boolean =>
  randomizer?.mode === 'online' && !mayPlayOnline(settings, race);

export { needsExperimental };
