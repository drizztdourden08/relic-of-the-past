/* @layer renderer-app @kind logic */
import { fitsControl } from '@rotp/mods';
import type { FoundMod, ModValue } from '@rotp/mods';
import { log } from '@app/log-bus';
import { modRecords } from '@app/storage/mod-records';
import type { ModRecord } from '@app/storage/mod-records';
import { useModsStore } from '@app/stores/mods-store';
import type { ModValues } from '@app/stores/mods-store';
import { bootOf } from '../box/boot-of';
import { boxRounds } from '../box/box-rounds';
import { openAppBox } from '../box/open-app-box';
import type { AppBox } from '../box/open-app-box.type';
import { modRows } from '../mod-rows';
import { rowsOfMod } from '../rows-of-mod';
import { answerApp } from './answer-app';
import { noteStop } from './note-stop';
import { runningMods } from './running-mods';
import { stopFor } from './stop-for';
import { unknownSettingsPage } from './unknown-settings-page';

const valuesOf = ({ manifest }: FoundMod, { settings }: ModRecord): ModValues =>
  Object.fromEntries(manifest.adds.settings.map((setting): [string, ModValue] => {
    const kept = settings[setting.key];
    return [setting.key, kept !== undefined && fitsControl(setting, kept) ? kept : setting.initial];
  }));

const openBox = (mod: FoundMod, code: string, dataVersion: string | null): AppBox => openAppBox({
  modId: mod.id,
  boot: { ...bootOf(mod, 'app', code), dataVersion },
  answer: answerApp(mod),
  onFault: (detail) => log.app(`[${mod.id}] ${detail}`, 'error'),
  onStop: (stop) => stopFor(mod.id, stop),
});

const startMod = async (mod: FoundMod, profileId: string, runsCode: boolean): Promise<void> => {
  const { id, app, manifest: { version } } = mod;
  const page = unknownSettingsPage(mod);
  if (page !== null) {
    noteStop(id, { kind: 'unknown-page', detail: page });
    return;
  }
  boxRounds.next(id);
  const record = await modRecords.load(profileId, id);
  useModsStore.setState(({ values, hud, running }) => ({ values: { ...values, [id]: valuesOf(mod, record) }, hud: { ...hud, [id]: mod.manifest.adds.values }, running: [...running, id] }));
  runningMods.set(id, { profileId, version, record, box: null });
  modRows.add(id, rowsOfMod(mod));
  if (runsCode && app !== null) runningMods.set(id, { profileId, version, record, box: openBox(mod, app, record.version) });
};

export { startMod };
