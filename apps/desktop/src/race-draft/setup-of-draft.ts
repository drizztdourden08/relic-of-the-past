/* @layer renderer-lib @kind logic */
import { placementHash, RACE_NAME_LENGTH } from '@rotp/run-record';
import type { RaceItems, RaceSetup } from '@rotp/run-record';
import { appVersion } from '@app/game/run/app-version';
import { romSha1Of } from '@app/game/run/rom-sha1-of';
import { rollPlacement } from '@app/randomizer/roll/roll-placement';
import { packsOfDraft } from './packs-of-draft';
import { withSeedSettings } from './with-seed-settings';
import type { RaceDraft, RaceSetupSource } from './race-draft.type';

const itemsOf = (randomizer: RaceSetupSource['randomizer']): RaceItems => {
  if (randomizer === undefined) return 'original';
  return randomizer.mode === 'online' ? 'archipelago' : 'randomizer';
};

const setupOfDraft = async (draft: RaceDraft, source: RaceSetupSource): Promise<RaceSetup> => {
  const { name, settings, ownGroups, widgets, allow } = draft;
  const { romFile, randomizer, palace } = source;
  const items = itemsOf(randomizer);
  const own = items === 'randomizer' ? randomizer : undefined;
  return {
    v: 1,
    name: name.trim().slice(0, RACE_NAME_LENGTH),
    app: await appVersion(),
    romSha1: await romSha1Of(romFile),
    items,
    options: randomizer === undefined ? null : { ...randomizer.options.values },
    hiddenSeed: own?.seed ?? null,
    placement: own === undefined ? null : placementHash(rollPlacement(own)),
    settings: withSeedSettings({ ...settings, extraDungeon: palace }, randomizer),
    ownGroups,
    packs: await packsOfDraft(draft, source),
    widgets,
    allow,
  };
};

export { setupOfDraft };
