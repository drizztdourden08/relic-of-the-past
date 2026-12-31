/* @layer renderer-app @kind logic */
import { widgets } from '@drizztdourden08/brock-react';
import { useModsStore } from '@app/stores/mods-store';
import { modRows } from '../mod-rows';
import { modPageId } from './mod-page-id';
import { runningMods } from './running-mods';

const without = <T>(record: Readonly<Record<string, T>>, drop: (key: string) => boolean): Record<string, T> =>
  Object.fromEntries(Object.entries(record).filter(([key]) => !drop(key)));

const stopMod = (id: string): void => {
  const running = runningMods.get(id);
  if (running === undefined) return;
  running.box?.close();
  runningMods.delete(id);
  modRows.list().forEach(({ owner, item }) => { if (owner === id && item.kind === 'page' && item.page.as === 'window') widgets.close(modPageId(id, item.page.id)); });
  modRows.dropOwner(id);
  useModsStore.setState((state) => ({
    running: state.running.filter((one) => one !== id),
    values: without(state.values, (key) => key === id),
    hud: without(state.hud, (key) => key === id),
    sent: without(state.sent, (key) => key.startsWith(modPageId(id, ''))),
  }));
};

export { stopMod };
