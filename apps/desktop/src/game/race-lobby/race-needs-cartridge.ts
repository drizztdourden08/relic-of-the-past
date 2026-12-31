/* @layer renderer-lib @kind logic */
import { wantsSecondCartridge } from '@rotp/features';
import { DEFAULT_SETTINGS } from '@rotp/game-core';
import { FOUR_SWORD_PALACE_KEY, gbaNeedsCartridge, gbaOfSeed } from '@rotp/randomizer';
import type { RaceSetup } from '@rotp/run-record';

const raceNeedsCartridge = ({ settings, options }: Pick<RaceSetup, 'settings' | 'options'>): boolean => {
  const wanted = wantsSecondCartridge({ ...DEFAULT_SETTINGS, ...settings }, options !== null);
  if (wanted || options === null) return wanted;
  return options[FOUR_SWORD_PALACE_KEY] === true || gbaNeedsCartridge(gbaOfSeed('', options));
};

export { raceNeedsCartridge };
