/* @layer renderer-components @kind logic */
import type { GameSettings } from '@rotp/features';
import { useFileSelectStore } from '@app/stores/file-select-store';

const syncFileSelectStore = ({ vanillaSafe, fileSelectLook }: GameSettings): void => {
  useFileSelectStore.getState().setLook(vanillaSafe === true ? 'original' : fileSelectLook);
};

export { syncFileSelectStore };
