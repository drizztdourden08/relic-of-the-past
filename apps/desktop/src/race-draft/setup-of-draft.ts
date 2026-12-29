/* @layer renderer-lib @kind logic */
import { placementHash, RACE_NAME_LENGTH } from '@rotp/run-record';
import type { RaceSetup } from '@rotp/run-record';
import { appVersion } from '@app/game/run/app-version';
import { romSha1Of } from '@app/game/run/rom-sha1-of';
import { rollPlacement } from '@app/randomizer/roll/roll-placement';
import { packsOfDraft } from './packs-of-draft';
import type { RaceDraft, RaceSetupSource } from './race-draft.type';

const setupOfDraft = async (draft: RaceDraft, source: RaceSetupSource): Promise<RaceSetup> => {
  const { name, settings, ownGroups, widgets, allow } = draft;
  const { romFile, randomizer, palace } = source;
  return {
    v: 1,
    name: name.trim().slice(0, RACE_NAME_LENGTH),
    app: await appVersion(),
    romSha1: await romSha1Of(romFile),
    items: randomizer === undefined ? 'original' : 'randomizer',
    options: randomizer === undefined ? null : { ...randomizer.options.values },
    hiddenSeed: randomizer?.seed ?? null,
    placement: randomizer === undefined ? null : placementHash(rollPlacement(randomizer)),
    settings: { ...settings, extraDungeon: palace, ...randomizer?.frozenSettings },
    ownGroups,
    packs: await packsOfDraft(draft, source),
    widgets,
    allow,
  };
};

export { setupOfDraft };
