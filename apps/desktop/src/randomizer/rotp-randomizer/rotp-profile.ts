/* @layer renderer-app @kind logic */
import type { RandomizerGame } from '@drizztdourden08/brock-randomizer';
import { raceSeed } from '@rotp/run-record';
import { settledOptionsOf } from '@app/hooks/randomizer/settled-options-of';
import { archipeliaFieldsOf } from '../options/archipelia-fields-of';
import { frozenSettingsOf } from '../options/frozen-settings-of';
import { optionValuesOf } from '../options/option-values-of';
import { randomSeed } from '../roll/random-seed';

const rotpProfile: RandomizerGame['profile'] = {
  toConfig: (form, options, values) => {
    const snapshot = settledOptionsOf(optionValuesOf(options));
    const frozenSettings = frozenSettingsOf(snapshot.values);
    return {
      mode: form.mode,
      seed: raceSeed.open(form.seed.trim()) || randomSeed(),
      options: snapshot,
      ...(form.mode === 'archipelia' ? archipeliaFieldsOf(snapshot.values, values) : {}),
      ...(Object.keys(frozenSettings).length > 0 ? { frozenSettings } : {}),
    };
  },
};

export { rotpProfile };
