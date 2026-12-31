/* @layer renderer-app @kind logic */
import { asksMore } from '@rotp/mods';
import { useModsStore } from '@app/stores/mods-store';
import { setModOn } from '../run/set-mod-on';
import { modQuestions } from './mod-questions';

const turnMod = async (id: string, on: boolean): Promise<void> => {
  const { found, about, contents } = useModsStore.getState();
  const one = found.find((read) => read.id === id);
  if (on && one?.ok === true && asksMore(one.mod.manifest, about[id])) {
    modQuestions.ask({ mod: one.mod, opened: null, claims: contents[id]?.claims ?? [] });
    return;
  }
  await setModOn(id, on);
};

export { turnMod };
