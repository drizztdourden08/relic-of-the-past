/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { SCREEN_KEY } from './layout-roots.constants';
import { editRoot } from './edit-root';
import { focusRoot } from './focus-root';
import { layoutRootsOf } from './layout-roots-of';
import { rootNear } from './root-near';
import type { HudLayout } from '@rotp/hud';
import type { CurrentRoot, LayoutChange } from './layout-roots.type';

const useCurrentRoot = (layout: HudLayout, applyToLayout: (change: LayoutChange) => void): CurrentRoot => {
  const [wanted, open] = useState(SCREEN_KEY);
  const roots = useMemo(() => layoutRootsOf(layout), [layout]);
  const { key, picked } = useMemo(() => rootNear(layout, roots, wanted), [layout, roots, wanted]);
  const doc = useMemo(() => focusRoot(layout, key), [key, layout]);
  const apply = useCallback(
    (change: LayoutChange) => applyToLayout((whole) => editRoot(whole, key, change)),
    [applyToLayout, key],
  );
  return { key, picked, roots, doc, open, apply };
};

export { useCurrentRoot };
