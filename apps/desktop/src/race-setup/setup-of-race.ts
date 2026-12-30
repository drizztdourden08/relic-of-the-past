/* @layer renderer-lib @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import {
  initHostMenu, loadBakedLetters, mergeSettings, primeLiveSettings, pushPendingJapaneseGraphics, pushPendingLanguageScreens, reassertHostGates,
  serializeToIni, setModule, setState, wasmSetRunClock,
} from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { createBlobStore, createPartRecorder } from '@rotp/run-proof';
import type { RaceSetupCalls } from '@rotp/run-proof';
import { coreConfigIni } from '@app/game/core-config-ini';
import { reassertLiveFlagsAfterLoad } from '@app/game/live-settings';
import { pushPendingGameSprites } from '@app/game/sprite-packs';
import { rotpApplier } from '@app/randomizer/rotp-randomizer/rotp-applier';
import { rotpLog } from '@app/randomizer/rotp-randomizer/rotp-log';
import { loadJapaneseGraphics } from '@app/views/GameSession/behavior/load-japanese-graphics';
import { loadProfileText } from '@app/views/GameSession/behavior/load-profile-text';
import { freeBits } from './free-bits';
import { freeLines } from './free-lines';
import { ownVariants } from './own-variants';
import { placementOfRace } from './placement-of-race';
import { SETUP_TAG } from './race-setup.constants';
import type { SetupInput } from './setup-of-race.type';

const startCore = (core: EmscriptenModule): void => {
  setModule(core);
  loadBakedLetters(core);
  pushPendingLanguageScreens(core);
  pushPendingJapaneseGraphics(core);
  pushPendingGameSprites(core);
  setState({ status: 'running', error: null });
  reassertHostGates();
  reassertLiveFlagsAfterLoad();
  initHostMenu();
  wasmSetRunClock(true);
};

const bootCore = ({ core, assets }: SetupInput, config: string): void => {
  core.FS.writeFile('/zelda3_assets.dat', assets);
  core.FS.writeFile('/zelda3.ini', config);
  core.FS.mkdir('/saves');
  core.ccall('WasmReplayInit', 'number', [], []);
};

const setupOfRace = async (input: SetupInput): Promise<RaceSetupCalls> => {
  const { core, profile, own, assets } = input;
  const { race } = profile;
  if (race === undefined) throw new Error('the profile is no race');
  const placement = placementOfRace(race);
  const settings = mergeSettings(own, race);
  useProfilesStore.setState({ active: profile });
  await loadJapaneseGraphics();
  const { language } = await loadProfileText(profile, assets.slice().buffer, settings);
  const config = coreConfigIni(serializeToIni(settings, undefined, language));
  bootCore(input, config);
  const recorder = createPartRecorder({ core, boot: { config, save: null, files: [] }, store: createBlobStore([]), own: {} });
  primeLiveSettings(settings);
  startCore(core);
  if (placement !== null) {
    const armed = await rotpApplier.apply(placement, { tag: SETUP_TAG, log: rotpLog, suppress: () => undefined, reportCheck: () => undefined });
    if (!armed.ok) throw new Error('the items could not be placed');
  }
  const { calls, blobs } = recorder.read();
  const variants = ownVariants(settings, race);
  return { config, calls, blobs, free: freeBits(settings, variants), freeLines: freeLines(settings, variants) };
};

export { setupOfRace };
