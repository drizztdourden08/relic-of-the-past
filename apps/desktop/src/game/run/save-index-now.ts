/* @layer bridge-wasm @kind logic */
import { saveRunIndex } from '../../storage/profile-data-store';
import { useRunStore } from '../../stores/run-store';

const saveIndexNow = (): Promise<void> => {
  const { profileId, index } = useRunStore.getState();
  return profileId === null ? Promise.resolve() : saveRunIndex(profileId, index);
};

export { saveIndexNow };
