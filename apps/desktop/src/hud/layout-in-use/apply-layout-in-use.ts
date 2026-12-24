/* @layer renderer-lib @kind logic */
import { DEFAULT_LAYOUT } from '@rotp/hud';
import { resolveStoredLayout } from '@app/hud/layout-document-io';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';

const applyLayoutInUse = async (layoutId: string | undefined, isStale: () => boolean = () => false): Promise<void> => {
  const layout = await resolveStoredLayout(layoutId ?? DEFAULT_LAYOUT.id);
  if (!isStale()) useHudLayoutStore.getState().setLayout(layout);
};

export { applyLayoutInUse };
