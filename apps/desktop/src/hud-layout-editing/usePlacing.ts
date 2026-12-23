/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { usePlacedLayout } from '@app/views/HudLayoutView';
import { measureOf } from './measure-of';
import { useMenuPreview } from './menu-preview';
import type { MenuPreviewArgs } from './menu-preview';
import type { StagePlacing } from './stage-placing.type';

const usePlacing = (args: MenuPreviewArgs): StagePlacing => {
  const { root, sample, words } = args;
  const ctx = useMemo(() => measureOf(sample, words), [sample, words]);
  const alone = usePlacedLayout(root.doc, sample.view, ctx);
  const menu = useMenuPreview(args);
  const shown = useMemo(
    () => (menu ? { ...sample, dataScope: { ...sample.dataScope, ...menu.numbers } } : sample),
    [menu, sample],
  );
  return { placed: menu?.placed ?? alone, sample: shown, menu: menu?.drawing };
};

export { usePlacing };
