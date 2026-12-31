/* @layer renderer-components @kind logic */
import type { GameSettings } from '@rotp/features';
import { useFileSelectStore } from '@app/stores/file-select-store';

const syncFileSelectStore = ({ vanillaSafe, fileSelectLook, nameKeyboard }: GameSettings): void => {
  const store = useFileSelectStore.getState();
  store.setLook(vanillaSafe === true ? 'original' : fileSelectLook);
  store.setNameKeyboard(nameKeyboard);
};

export { syncFileSelectStore };
