/* @layer renderer-app @kind hook */
import { useLayoutEffect } from 'react';
import { BUILT_IN_LAYOUTS } from '@rotp/hud';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useStreamStore } from '../../../store/useStreamStore';

const usePickedLayout = (id: string): boolean => {
  const own = useStreamStore((s) => s.slices.look?.files.layouts[id]);
  const shown = useStreamStore((s) => s.slices.hud?.layout);
  const picked = id === '' ? undefined : BUILT_IN_LAYOUTS.find((layout) => layout.id === id) ?? own;

  useLayoutEffect(() => {
    const layout = picked ?? shown;
    if (layout) useHudLayoutStore.getState().setLayout(layout);
  }, [picked, shown]);

  return picked !== undefined;
};

export { usePickedLayout };
