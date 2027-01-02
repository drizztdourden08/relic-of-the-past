/* @layer renderer-lib @kind logic */
import { CLASSIC_SETTINGS } from '@rotp/features';
import type { RaceHere } from '@rotp/race-lobby';
import { appVersion } from '@app/game/run/app-version';
import { romSha1Of } from '@app/game/run/rom-sha1-of';
import { listSupplements } from '@app/storage/roms-store';
import { PALACE_SETTING } from './race-lobby.constants';
import { installedPacks } from './installed-packs';
import { raceNeedsCartridge } from './race-needs-cartridge';

const raceHereOf = async (romFile: string): Promise<RaceHere> => {
  const [app, romSha1, supplements, hasPack] = await Promise.all([appVersion(), romSha1Of(romFile), listSupplements(), installedPacks()]);
  return {
    app, romSha1, hasPack,
    hasPalaceRom: supplements.length > 0,
    needsPalaceRom: raceNeedsCartridge,
    knowsSetting: (key) => key === PALACE_SETTING || key in CLASSIC_SETTINGS,
  };
};

export { raceHereOf };
