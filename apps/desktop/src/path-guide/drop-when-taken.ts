/* @layer renderer-lib @kind logic */
import type { CheckId } from '@rotp/game-data';
import { getCompletedChecks } from '@app/game/tracker';
import { usePathGuideStore } from '@app/stores/path-guide-store';

const dropWhenTaken = (): void => {
  const { target, drop } = usePathGuideStore.getState();
  if (target !== null && getCompletedChecks().has(target as CheckId)) drop();
};

export { dropWhenTaken };
