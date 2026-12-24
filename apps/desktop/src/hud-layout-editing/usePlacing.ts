/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { placeLayout } from '@app/views/HudLayoutView';
import { measureOf } from './measure-of';
import { useMenuPreview } from './menu-preview';
import type { MenuPreviewArgs } from './menu-preview';
import type { StagePlacing } from './stage-placing.type';

const usePlacing = (args: MenuPreviewArgs): StagePlacing => {
  const { root: { doc }, sample, words } = args;
  const menu = useMenuPreview(args);
  const placed = useMemo(
    () => menu?.placed ?? placeLayout(doc, sample.view, measureOf(sample, words)),
    [doc, menu, sample, words],
  );
  const shown = useMemo(
    () => (menu ? { ...sample, dataScope: { ...sample.dataScope, ...menu.numbers } } : sample),
    [menu, sample],
  );
  return { placed, sample: shown, menu: menu?.drawing, trouble: menu?.trouble ?? null };
};

export { usePlacing };
