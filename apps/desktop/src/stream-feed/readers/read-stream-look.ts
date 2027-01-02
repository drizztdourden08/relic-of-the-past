/* @layer renderer-lib @kind logic */
import type { ButtonMapping } from '@rotp/game-data';
import type { StreamSlices } from '@rotp/stream-views';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { gameButtonMappings } from '@app/input/game-buttons';
import { mappingIcon } from '@app/input/mapping-icon';
import { gameI18n } from '@app/shell/game-locale';
import { useShownSavesStore } from '@app/stores/shown-saves-store';
import { readStores } from '@app/stream-stores';
import { readNamesSlice } from '@app/widget-mirror/read-names-slice';
import { lookFiles } from '../books/look-files';
import { readStreamLetters } from './read-stream-letters';

const buttonsNow = (): ButtonMapping[] => {
  const manager = getInputManager();
  const devices = manager.getDevices();
  return gameButtonMappings(manager.getProfile()).map((mapping) => {
    const icon = mappingIcon(mapping, mapping.binding, devices);
    return { snesButton: mapping.snesButton, binding: mapping.binding, icon: icon && { ...icon, path: null } };
  });
};

const readStreamLook = (): StreamSlices['look'] => ({
  stores: readStores('look'),
  language: gameI18n.locale,
  names: readNamesSlice(),
  letters: readStreamLetters(),
  buttons: buttonsNow(),
  files: lookFiles.current(),
  savePictures: useShownSavesStore.getState().pictures,
});

export { readStreamLook };
