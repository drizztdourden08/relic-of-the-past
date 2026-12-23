/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { slotLookup } from './flex-slots';
import { solveLookup } from './grid-solve-lookup';
import { measureOf } from './measure-of';
import { ownNodesOf } from './node-marks';
import { usePlacing } from './usePlacing';
import type { MenuPreviewArgs } from './menu-preview';

const useStagePlacing = (args: MenuPreviewArgs) => {
  const { root, words } = args;
  const { placed, sample, menu, trouble } = usePlacing(args);
  const { all } = placed;

  const own = useMemo(() => ownNodesOf(root.doc, all), [all, root.doc]);
  const gridSolve = useMemo(() => solveLookup(all, measureOf(sample, words)), [all, sample, words]);
  const flexSlots = useMemo(() => slotLookup(all), [all]);

  return { placed, sample, menu, trouble, own, gridSolve, flexSlots };
};

export { useStagePlacing };
