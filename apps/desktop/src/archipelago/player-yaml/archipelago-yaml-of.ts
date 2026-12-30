/* @layer renderer-lib @kind logic */
import { deliverableSetsOf, rotpPlayerFileOf, setExportOptionMessages } from '@rotp/randomizer';
import english from '@app/locales/en/randomizer-rotp.json';
import englishWorld from '@app/locales/en/randomizer-world.json';
import englishTricks from '@app/locales/en/tricks.json';
import type { ProfileRandomizerConfig } from '@app/profiles/types';
import type { YamlExtras } from './archipelago-yaml-of.type';

const archipelagoYamlOf = (config: ProfileRandomizerConfig, appVersion: string, extras: YamlExtras = {}) => {
  setExportOptionMessages({ ...englishTricks, ...english, ...englishWorld });
  return rotpPlayerFileOf({
    slotName: config.slotName,
    options: config.options,
    appVersion,
    seedText: config.seed,
    deliverable: config.deliverable ? deliverableSetsOf(config.deliverable) : {},
    deathLink: config.deathLink === true,
    ...extras,
  });
};

export { archipelagoYamlOf };
