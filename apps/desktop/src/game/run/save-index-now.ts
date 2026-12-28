/* @layer bridge-wasm @kind logic */
import { runData } from '../../storage/run-data';
import { useRunStore } from '../../stores/run-store';

const saveIndexNow = (): Promise<void> => {
  const { profileId, index } = useRunStore.getState();
  return profileId === null ? Promise.resolve() : runData.saveIndex(profileId, index);
};

export { saveIndexNow };
